package com.example.management.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.management.model.Item;
import com.example.management.service.ItemService;

@RestController
@RequestMapping("/api/items")
@CrossOrigin("*")
public class ItemController {

    private final ItemService service;//Handles HTTP requests (GET, POST, PUT, DELETE)

    public ItemController(ItemService service) {
        this.service = service;
    }

    // CREATE
    @PostMapping
    public Item add(@RequestBody Item item) {
        return service.add(item);
    }

    // READ ALL
    @GetMapping
    public List<Item> getAll() {
        return service.getAll();
    }

    // UPDATE
    @PutMapping("/{id}")
    public Item update(@PathVariable Long id, @RequestBody Item item) {
        return service.update(id, item);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
