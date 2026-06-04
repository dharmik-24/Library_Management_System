package com.LMS.LibraryManagementS.Controller;

import com.LMS.LibraryManagementS.Entity.Publisher;
import com.LMS.LibraryManagementS.Service.PublisherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/publishers")
public class PublisherController {
    @Autowired
    PublisherService publisherService;

    @GetMapping("get")
    public ResponseEntity<List<Publisher>> getAllPublisher(){
        List<Publisher> publisher=publisherService.getAllPublisher();
        return new ResponseEntity<>(publisher,HttpStatus.OK);
    }

    @GetMapping("get/{id}")
    public ResponseEntity<Publisher> getPublisher(@PathVariable int id){
        Publisher publisher=publisherService.getPublisherById(id);
        if(publisher==null)
            return ResponseEntity.notFound().build();
        return new ResponseEntity<>(publisher,HttpStatus.OK);
    }

    @PostMapping("add")
    public ResponseEntity<Publisher> savePublisher(@RequestBody Publisher publisher){
        Publisher createPublisher=publisherService.saveOrUpdate(publisher);
        return new ResponseEntity<>(createPublisher,HttpStatus.OK);
    }

    @PutMapping("put/{id}")
    public ResponseEntity<Publisher> updatePublisher(@PathVariable int id,@RequestBody Publisher publisher){
        Publisher existPublisher=publisherService.getPublisherById(id);
        if(existPublisher==null)
            return ResponseEntity.notFound().build();
        publisher.setId(id);
        publisherService.saveOrUpdate(publisher);
        return new ResponseEntity<>(publisher,HttpStatus.OK);
    }

    @DeleteMapping("delete/{id}")
    public ResponseEntity<Void> deletePublisher(@PathVariable int id){
        Publisher publisher=publisherService.getPublisherById(id);
        if(publisher==null)
            return ResponseEntity.notFound().build();
        publisherService.deletePublisherById(id);
        return ResponseEntity.noContent().build();
    }


}
