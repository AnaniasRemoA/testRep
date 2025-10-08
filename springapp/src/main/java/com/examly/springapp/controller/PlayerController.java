package com.examly.springapp.controller;

import com.examly.springapp.model.Player;
import com.examly.springapp.service.PlayerService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/players")
// @CrossOrigin(origins = "*") 
@CrossOrigin(origins = "https://8081-adfecefdeeedaceebbbdbcfdbdb.premiumproject.examly.io")
public class PlayerController {

    @Autowired
    private PlayerService playerService;

    //  Add a new player
    @PostMapping("/addPlayer")
    public Player addPlayer(@RequestBody Player player) {
        return playerService.savePlayer(player);
    }

    // Get all players
    @GetMapping("/allPlayers")
    public List<Player> getAllPlayers() {
        return playerService.getAllPlayers();
    }

    // Get players by position
    @GetMapping("/byPosition")
    public List<Player> getPlayersByPosition(@RequestParam String position) {
        return playerService.getPlayersByPosition(position);
    }

    // Get players sorted by country (desc)
    @GetMapping("/sortedByCountry")
    public List<Player> getPlayersSortedByCountry() {
        return playerService.getPlayersSortedByCountry();
    }

    // Get player by ID
    @GetMapping("/{id}")
    public Player getPlayerById(@PathVariable Long id) {
        return playerService.getPlayerById(id);
    }

    // Update player by ID
    @PutMapping("/{id}")
    public Player updatePlayer(@PathVariable Long id, @RequestBody Player updatedPlayer) {
        Player existingPlayer = playerService.getPlayerById(id);

        existingPlayer.setPlayerName(updatedPlayer.getPlayerName());
        existingPlayer.setCountry(updatedPlayer.getCountry());
        existingPlayer.setPosition(updatedPlayer.getPosition());
        existingPlayer.setAge(updatedPlayer.getAge());
        existingPlayer.setGoals(updatedPlayer.getGoals());

        return playerService.savePlayer(existingPlayer);
    }

    // Delete player by ID
    @DeleteMapping("/{id}")
    public String deletePlayer(@PathVariable Long id) {
        playerService.deletePlayer(id);
        return "Player deleted with id: " + id;
    }
}