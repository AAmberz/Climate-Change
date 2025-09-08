--Monthly Temprature Trends

SELECT TO_CHAR("Date", 'Month') AS Month_Name,   
	AVG("Temperature") AS Avg_Temperature   
FROM "Climate Change"."Combined Data"   
GROUP BY TO_CHAR("Date", 'Month'), EXTRACT(MONTH FROM "Date")   
ORDER BY EXTRACT(MONTH FROM "Date");