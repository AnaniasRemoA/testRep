package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.model.Player;

@Repository
public interface PlayerRepository extends JpaRepository <Player, Long> {

     // Custom finder method - get players by position
     List<Player> findByPosition(String position);

     // Custom finder method - get players sorted by country (descending order)
     List<Player> findAllByOrderByCountryDesc();
}  

