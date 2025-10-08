package com.examly.springapp.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.examly.springapp.exception.PlayerNotFoundException;
import com.examly.springapp.model.Player;
import com.examly.springapp.repository.PlayerRepository;

@Service
public class PlayerService {

    @Autowired
    private PlayerRepository playerRepository;

    // Save player (create/update)
    public Player savePlayer(Player player) {
        return playerRepository.save(player);
    }

    // Get all players
    public List<Player> getAllPlayers() {
        return playerRepository.findAll();
    }

    // Get players by position
    public List<Player> getPlayersByPosition(String position) {
        return playerRepository.findByPosition(position);
    }

    // Get players sorted by country
    public List<Player> getPlayersSortedByCountry() {
        return playerRepository.findAllByOrderByCountryDesc();
    }

    // Get player by ID
    public Player getPlayerById(Long id) {
        return playerRepository.findById(id)
                .orElseThrow(() -> new PlayerNotFoundException("Player not found with id: " + id));
    }

    // Delete player by ID
    public void deletePlayer(Long id) {
        if (!playerRepository.existsById(id)) {
            throw new PlayerNotFoundException("Player not found with id: " + id);
        }
        playerRepository.deleteById(id);
    }
}
