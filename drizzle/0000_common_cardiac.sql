-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations

CREATE TABLE `endereco` (
	`id_endereco` int AUTO_INCREMENT NOT NULL,
	`logradouro` varchar(255) NOT NULL,
	`numero` varchar(6) NOT NULL,
	`bairro` varchar(255) NOT NULL,
	`cep` varchar(8) NOT NULL,
	`cidade` varchar(100) NOT NULL,
	`uf` varchar(3) NOT NULL,
	CONSTRAINT `endereco_id_endereco` PRIMARY KEY(`id_endereco`)
);
--> statement-breakpoint
CREATE TABLE `user` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(255),
	`criado_em` timestamp DEFAULT ((now() - interval 3 hour)),
	CONSTRAINT `user_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_email_unique` UNIQUE(`email`)
);

