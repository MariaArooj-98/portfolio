-- Illustrative schema for the portfolio case study. No hospital data is included.
CREATE TABLE hospital (
    hospital_id INTEGER PRIMARY KEY,
    country_code CHAR(2) NOT NULL
);

CREATE TABLE hospital_month (
    hospital_id INTEGER NOT NULL REFERENCES hospital(hospital_id),
    report_month DATE NOT NULL,
    occupied_bed_days INTEGER CHECK (occupied_bed_days >= 0),
    energy_kwh DECIMAL(16, 2) CHECK (energy_kwh >= 0),
    water_m3 DECIMAL(16, 2) CHECK (water_m3 >= 0),
    waste_kg DECIMAL(16, 2) CHECK (waste_kg >= 0),
    carbon_kg_co2e DECIMAL(16, 2) CHECK (carbon_kg_co2e >= 0),
    workforce_safety_incidents INTEGER CHECK (workforce_safety_incidents >= 0),
    governance_reviews_completed INTEGER CHECK (governance_reviews_completed >= 0),
    source_batch_id VARCHAR(100) NOT NULL,
    PRIMARY KEY (hospital_id, report_month)
);

CREATE TABLE hospital_month_age_band (
    hospital_id INTEGER NOT NULL,
    report_month DATE NOT NULL,
    age_band VARCHAR(20) NOT NULL,
    aggregate_count INTEGER NOT NULL CHECK (aggregate_count >= 0),
    PRIMARY KEY (hospital_id, report_month, age_band),
    FOREIGN KEY (hospital_id, report_month) REFERENCES hospital_month(hospital_id, report_month)
);

CREATE VIEW country_month_waste AS
SELECT h.country_code, m.report_month,
       COUNT(*) AS submitted_hospitals,
       COUNT(CASE WHEN m.waste_kg IS NOT NULL AND m.occupied_bed_days > 0 THEN 1 END) AS hospitals_with_rate_inputs,
       SUM(m.waste_kg) AS reported_waste_kg,
       1.0 * SUM(CASE WHEN m.occupied_bed_days > 0 THEN m.waste_kg END)
           / NULLIF(SUM(CASE WHEN m.waste_kg IS NOT NULL AND m.occupied_bed_days > 0 THEN m.occupied_bed_days END), 0)
           AS waste_kg_per_occupied_bed_day
FROM hospital_month AS m JOIN hospital AS h ON h.hospital_id = m.hospital_id
GROUP BY h.country_code, m.report_month;
