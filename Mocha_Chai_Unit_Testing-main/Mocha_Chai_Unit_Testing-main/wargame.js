// ==========================
// WAR CARD GAME (2 Players)
// ==========================

// Card suits for display
const cardSuits = ["Spades 🗡️", "Hearts ❤️", "Diamonds 💎", "Clubs 🍀"];

// Card class represents a single playing card
class Card {
  constructor(suit, value) {
    this.suit = suit;       // e.g., "Hearts ❤️"
    this.value = value;     // 2 - 14 (11=Jack, 12=Queen, 13=King, 14=Ace)
  }

  // Human-readable string representation of the card
  toString() {
    let displayValue;
    if (this.value === 11) displayValue = "J";
    else if (this.value === 12) displayValue = "Q";
    else if (this.value === 13) displayValue = "K";
    else if (this.value === 14) displayValue = "A";
    else displayValue = this.value.toString();
    return `${displayValue} of ${this.suit}`;
  }
}

// Deck class represents a standard 52-card deck
class Deck {
  constructor() {
    this.cards = [];
    this.createDeck();
    this.shuffle();
  }

  // Create 52 cards, 4 suits × 13 values
  createDeck() {
    for (const suit of cardSuits) {
      for (let value = 2; value <= 14; value++) {
        this.cards.push(new Card(suit, value));
      }
    }
  }

  // Fisher-Yates shuffle algorithm
  shuffle() {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  // Deal cards evenly to two players
  deal() {
    const half = this.cards.length / 2;
    const hand1 = this.cards.slice(0, half);
    const hand2 = this.cards.slice(half);
    return [hand1, hand2];
  }
}

// Player class represents a player in the game
class Player {
  constructor(name, hand) {
    this.name = name;
    this.hand = hand;       // Array of Card objects
    this.score = 0;         // Tracks points won
  }

  // Play the next card (removes from hand)
  playCard() {
    return this.hand.shift();
  }

  // Increment score by 1
  winPoint() {
    this.score += 1;
  }
}

// Game class controls the flow of WAR
class Game {
  constructor() {
    this.deck = new Deck();
    const [hand1, hand2] = this.deck.deal();
    this.player1 = new Player("Player 1", hand1);
    this.player2 = new Player("Player 2", hand2);
    this.rounds = hand1.length; // 26 rounds
  }

  // Compare two cards, award points
  playRound(roundNumber) {
    const card1 = this.player1.playCard();
    const card2 = this.player2.playCard();

    console.log(`--- Round ${roundNumber} ---`);
    console.log(`${this.player1.name} plays: ${card1.toString()}`);
    console.log(`${this.player2.name} plays: ${card2.toString()}`);

    if (card1.value > card2.value) {
      console.log(`${this.player1.name} wins the round!`);
      this.player1.winPoint();
    } else if (card2.value > card1.value) {
      console.log(`${this.player2.name} wins the round!`);
      this.player2.winPoint();
    } else {
      console.log("It's a tie! No points awarded.");
    }

    console.log(`Scores → ${this.player1.name}: ${this.player1.score} | ${this.player2.name}: ${this.player2.score}\n`);
  }

  // Run the full game
  startGame() {
    console.log("🃏 Starting the Game of WAR!\n");

    for (let i = 1; i <= this.rounds; i++) {
      this.playRound(i);
    }

    console.log("=== GAME OVER ===");
    console.log(`Final Scores → ${this.player1.name}: ${this.player1.score} | ${this.player2.name}: ${this.player2.score}`);

    if (this.player1.score > this.player2.score) {
      console.log(`${this.player1.name} WINS! 🎉`);
    } else if (this.player2.score > this.player1.score) {
      console.log(`${this.player2.name} WINS! 🎉`);
    } else {
      console.log("The game ends in a TIE! 🤝");
    }
  }
}

// ==========================
// EXECUTE THE GAME
// ==========================
const game = new Game();
game.startGame();
