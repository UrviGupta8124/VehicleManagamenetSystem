package com.example.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.management.model.Item;

public interface ItemRepository extends JpaRepository<Item, Long> {
    // CRUD methods are automatically provided
}
