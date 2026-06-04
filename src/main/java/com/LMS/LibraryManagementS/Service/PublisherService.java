package com.LMS.LibraryManagementS.Service;

import com.LMS.LibraryManagementS.Entity.Publisher;
import com.LMS.LibraryManagementS.Repository.PublisherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PublisherService {

    @Autowired
    PublisherRepository publisherRepository;

    public List<Publisher> getAllPublisher(){
        return publisherRepository.findAll();
    }

    public Publisher getPublisherById(int id){
        return publisherRepository.findById(id)
                .orElse(null);
    }

    public Publisher saveOrUpdate(Publisher publisher){
        return publisherRepository.save(publisher);
    }

    public void deletePublisherById(int id){
        publisherRepository.findById(id)
                .orElse(null);
        publisherRepository.deleteById(id);
    }

}
