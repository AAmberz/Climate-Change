SET datestyle TO 'ISO, MDY';

COPY "Climate Change"."Brazil"
FROM 'Z:/SQL/ProjectResume/Climate chnage data/brazil_climate_data.csv'
WITH (FORMAT csv, HEADER, DELIMITER ',', QUOTE '"', ESCAPE '"');