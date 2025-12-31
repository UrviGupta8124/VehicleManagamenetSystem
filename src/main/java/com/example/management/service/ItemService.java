package com.example.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.management.model.Item;
import com.example.management.repository.ItemRepository;

@Service
public class ItemService {
//“Service layer contains actual logic of the application.”
    private final ItemRepository repo;

    public ItemService(ItemRepository repo) {
        this.repo = repo;
    }

    public Item add(Item item) {
        return repo.save(item);
    }

    public List<Item> getAll() {
        return repo.findAll();
    }

    public Item update(Long id, Item newData) {
        return repo.findById(id)
                .map(existing -> {
                    existing.setField1(newData.getField1());
                    existing.setField2(newData.getField2());
                    existing.setField3(newData.getField3());
                    return repo.save(existing);
                })
                .orElse(null);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
