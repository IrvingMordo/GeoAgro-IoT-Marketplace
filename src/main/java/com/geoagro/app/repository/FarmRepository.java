package com.geoagro.app.repository;

import com.geoagro.app.model.document.Farm;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface FarmRepository extends MongoRepository<Farm, String> {

    Optional<Farm> findByFarmId(String farmId);

    boolean existsByFarmId(String farmId);
}
