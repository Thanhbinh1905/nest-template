include .env
export $(shell sed 's/=.*//' .env)

psql:
	docker exec -it nest_template_db psql -U $(DB_USER) -d $(DB_NAME)