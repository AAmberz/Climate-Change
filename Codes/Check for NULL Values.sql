--Check for NULL Values
select * 
from "Climate Change"."Combined Data" 
where "Record ID" IS NULL 
or "Date" IS NULL 
or "Country" IS NULL 
or "City" IS NULL 
or "Temperature" IS NULL 
or "Humidity" IS NULL 
or "Precipitation" IS NULL 
or "Air Quality Index" IS NULL 
or "Extreme Weather Events" IS NULL 
or "Climate Classification" IS NULL 
or "Climate Zone" IS NULL 
or "Biome Type" IS NULL 
or "Heat Index" IS NULL 
or "Wind Speed" IS NULL 
or "Wind Direction" IS NULL 
or "Season" IS NULL 
or "Population Exposure" IS NULL 
or "Economic Impact Estimate" IS NULL 
or "Infrastructure Vulnerability Score" IS NULL; 