import random #allowa to generate random numbers 

def roll():
    min_value = 1
    max_value = 6
    roll = random.randint(min_value, max_value)
    return roll

while True:
    players = input("Enter the number of players (2-4): ")
    if players.isdigit():
        players = int(players)
        if 2 <= players <= 4:
            break
        else:
            print("Must be between 2 and 4 players.")
    else:
        print("Invalid input. Please enter a number.")

max_score = 50
#creating a list of 0's for each player.
player_scores = [0 for _ in range(players)] #list of 0 for each player. The underscore is used when we don't care about the variable. in range just means go that many times essentially.

while max(player_scores) < max_score:

    for player_idx in range(players):
        print("\n Player number", player_idx + 1, "'s turn")
        print("Your current total score is :", player_scores[player_idx], "\n")
        current_score = 0

        while True:
            should_roll = input("if player" + str(player_idx + 1) + "wants to roll type (y)? ")
            if should_roll.lower() != "y":
                break
            value = roll()
            if value == 1:
                print("You rolled a 1! Turn over.")
                current_score = 0
                break
            else:
                current_score += value
                print(f"You rolled a: {value}")

            print("Your current score: ", current_score)

        player_scores[player_idx] += current_score
        print("Your total score is :", player_scores[player_idx])
        
max_score = max(player_scores)
winning_idx = player_scores.index(max_score)
print("Player number " + winning_idx + 1 + " wins with a score of " + max_score)
    
