package com.example.adoptme.repository;

import com.example.adoptme.entity.Pet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PetRepository extends JpaRepository<Pet, Long> {
    List<Pet> findByAvailable(Boolean available);
    List<Pet> findByType(String type);
}