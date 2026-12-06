package com.orbe.api.settings;

import org.springframework.data.jpa.repository.JpaRepository;

interface SettingsRepository extends JpaRepository<StoreSettings, Long> {
}
