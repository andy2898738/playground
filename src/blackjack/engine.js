// 100% Fair 6-Deck Blackjack Engine (System Dealer, Double Down, Split, 5-Card Charlie)

const SUITS = ["♠", "♥", "♦", "♣"];
const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

export function createShoe(decks = 6) {
  const shoe = [];
  for (let d = 0; d < decks; d++) {
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        shoe.push({ suit, rank });
      }
    }
  }
  // Unbiased Fisher-Yates shuffle
  for (let i = shoe.length - 1; i > 0; i--) {
    let r;
    if (typeof crypto !== "undefined" && crypto.getRandomValues) {
      const arr = new Uint32Array(1);
      crypto.getRandomValues(arr);
      r = arr[0] % (i + 1);
    } else {
      r = Math.floor(Math.random() * (i + 1));
    }
    const tmp = shoe[i];
    shoe[i] = shoe[r];
    shoe[r] = tmp;
  }
  return shoe;
}

export function cardPointValue(card) {
  if (!card) return 0;
  if (card.rank === "A") return 11;
  if (["K", "Q", "J", "10"].includes(card.rank)) return 10;
  return Number(card.rank) || 0;
}

export function evaluateHand(cards, { isSplitHand = false } = {}) {
  let total = 0;
  let aces = 0;
  for (const c of cards) {
    if (c.rank === "A") {
      aces += 1;
      total += 11;
    } else {
      total += cardPointValue(c);
    }
  }
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }
  const isSoft = aces > 0 && total <= 21;
  const isBust = total > 21;
  const isBlackjack = cards.length === 2 && total === 21 && !isSplitHand;
  const isFiveCardCharlie = cards.length >= 5 && total <= 21;
  return { total, isSoft, isBust, isBlackjack, isFiveCardCharlie };
}

export function canSplitHand(hand, allHandsCount, playerCoins) {
  if (!hand || hand.done || allHandsCount >= 2 || hand.cards.length !== 2) return false;
  if (playerCoins < hand.bet) return false;
  const v0 = cardPointValue(hand.cards[0]);
  const v1 = cardPointValue(hand.cards[1]);
  return v0 === v1;
}

export function canDoubleHand(hand, playerCoins) {
  if (!hand || hand.done || hand.cards.length !== 2) return false;
  return playerCoins >= hand.bet;
}

export function createRoundState({ shoe, seats, ante, roundId = 1 }) {
  let activeShoe = Array.isArray(shoe) && shoe.length >= 52 ? [...shoe] : createShoe(6);
  const draw = () => {
    if (activeShoe.length === 0) activeShoe = createShoe(6);
    return activeShoe.pop();
  };

  const players = seats.map((s) => ({
    id: s.id,
    name: s.name,
    isAI: Boolean(s.isAI),
    coins: Math.max(0, Number(s.coins ?? 500) - ante),
    hands: [
      {
        cards: [draw(), draw()],
        bet: ante,
        isSplitHand: false,
        doubled: false,
        done: false,
        result: null,
        payout: 0
      }
    ],
    activeHandIdx: 0
  }));

  const dealer = {
    cards: [draw(), draw()],
    revealed: false
  };

  const state = {
    roundId,
    ante,
    shoe: activeShoe,
    dealer,
    players,
    turnPlayerIdx: 0,
    phase: "playing", // "playing" | "dealer" | "settled"
    settled: false
  };

  // Auto-mark natural Blackjacks as done
  for (const p of state.players) {
    const ev = evaluateHand(p.hands[0].cards);
    if (ev.isBlackjack) p.hands[0].done = true;
  }

  // If dealer has natural Blackjack, reveal & settle immediately!
  const dealerEv = evaluateHand(dealer.cards);
  if (dealerEv.isBlackjack) {
    dealer.revealed = true;
    settleRound(state);
    return state;
  }

  advanceTurn(state);
  return state;
}

export function advanceTurn(state) {
  if (state.phase !== "playing") return;
  while (state.turnPlayerIdx < state.players.length) {
    const p = state.players[state.turnPlayerIdx];
    while (p.activeHandIdx < p.hands.length && p.hands[p.activeHandIdx].done) {
      p.activeHandIdx++;
    }
    if (p.activeHandIdx < p.hands.length) return;
    state.turnPlayerIdx++;
  }
  // All players done -> Dealer phase
  runDealerAndSettle(state);
}

export function playerAction(state, playerId, action) {
  if (state.phase !== "playing") return { ok: false, reason: "非玩家回合" };
  const p = state.players[state.turnPlayerIdx];
  if (!p || p.id !== playerId) return { ok: false, reason: "尚未輪到你" };
  const hand = p.hands[p.activeHandIdx];
  if (!hand || hand.done) return { ok: false, reason: "此手牌已結束" };

  const draw = () => {
    if (state.shoe.length === 0) state.shoe = createShoe(6);
    return state.shoe.pop();
  };

  if (action === "hit") {
    hand.cards.push(draw());
    const ev = evaluateHand(hand.cards, { isSplitHand: hand.isSplitHand });
    if (ev.isBust || ev.total === 21 || ev.isFiveCardCharlie) {
      hand.done = true;
      advanceTurn(state);
    }
    return { ok: true, extraBet: 0 };
  }

  if (action === "stand") {
    hand.done = true;
    advanceTurn(state);
    return { ok: true, extraBet: 0 };
  }

  if (action === "double") {
    if (!canDoubleHand(hand, p.coins)) return { ok: false, reason: "鬼島幣不足或無法加倍" };
    const extraBet = hand.bet;
    p.coins -= extraBet;
    hand.bet += extraBet;
    hand.doubled = true;
    hand.cards.push(draw());
    hand.done = true;
    advanceTurn(state);
    return { ok: true, extraBet };
  }

  if (action === "split") {
    if (!canSplitHand(hand, p.hands.length, p.coins)) return { ok: false, reason: "無法分牌或鬼島幣不足" };
    const extraBet = hand.bet;
    p.coins -= extraBet;
    const c1 = hand.cards[0];
    const c2 = hand.cards[1];
    p.hands = [
      { cards: [c1, draw()], bet: extraBet, isSplitHand: true, doubled: false, done: false, result: null, payout: 0 },
      { cards: [c2, draw()], bet: extraBet, isSplitHand: true, doubled: false, done: false, result: null, payout: 0 }
    ];
    p.activeHandIdx = 0;
    return { ok: true, extraBet };
  }

  return { ok: false, reason: "未知操作" };
}

export function chooseAiAction(state, p) {
  const hand = p.hands[p.activeHandIdx];
  if (!hand || hand.done) return "stand";
  const ev = evaluateHand(hand.cards, { isSplitHand: hand.isSplitHand });
  const dealerUp = cardPointValue(state.dealer.cards[0]);

  if (canSplitHand(hand, p.hands.length, p.coins)) {
    const val = cardPointValue(hand.cards[0]);
    if (val === 11 || val === 8) return "split";
  }
  if (canDoubleHand(hand, p.coins) && (ev.total === 11 || (ev.total === 10 && dealerUp <= 9))) {
    return "double";
  }
  if (ev.total <= 11) return "hit";
  if (ev.total >= 17) return "stand";
  if (dealerUp >= 2 && dealerUp <= 6 && !ev.isSoft) return "stand";
  return "hit";
}

function runDealerAndSettle(state) {
  state.phase = "dealer";
  state.dealer.revealed = true;

  // Check if any player hand is still alive (not busted and not already natural BJ)
  const anyLiveNonBj = state.players.some((p) =>
    p.hands.some((h) => {
      const ev = evaluateHand(h.cards, { isSplitHand: h.isSplitHand });
      return !ev.isBust && !ev.isBlackjack;
    })
  );

  if (anyLiveNonBj) {
    while (true) {
      const dEv = evaluateHand(state.dealer.cards);
      if (dEv.total >= 17) break; // Fair standard: hit <= 16, stand >= 17
      if (state.shoe.length === 0) state.shoe = createShoe(6);
      state.dealer.cards.push(state.shoe.pop());
    }
  }
  settleRound(state);
}

export function settleRound(state) {
  if (state.settled) return;
  state.settled = true;
  state.phase = "settled";
  state.dealer.revealed = true;
  const dEv = evaluateHand(state.dealer.cards);

  for (const p of state.players) {
    for (const h of p.hands) {
      const pEv = evaluateHand(h.cards, { isSplitHand: h.isSplitHand });
      if (pEv.isBust) {
        h.result = "bust";
        h.payout = 0;
      } else if (pEv.isBlackjack && !dEv.isBlackjack) {
        h.result = "blackjack";
        h.payout = Math.round(h.bet * 2.5); // 3:2 payout + original bet
      } else if (dEv.isBlackjack && !pEv.isBlackjack) {
        h.result = "lose";
        h.payout = 0;
      } else if (pEv.isBlackjack && dEv.isBlackjack) {
        h.result = "push";
        h.payout = h.bet;
      } else if (pEv.isFiveCardCharlie) {
        h.result = "charlie";
        h.payout = h.bet * 2;
      } else if (dEv.isBust || pEv.total > dEv.total) {
        h.result = "win";
        h.payout = h.bet * 2;
      } else if (pEv.total === dEv.total) {
        h.result = "push";
        h.payout = h.bet;
      } else {
        h.result = "lose";
        h.payout = 0;
      }
      p.coins += h.payout;
    }
  }
}
