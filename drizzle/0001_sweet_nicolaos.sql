CREATE TABLE `leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(120) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(40) NOT NULL,
	`segment` varchar(80) NOT NULL,
	`message` text,
	`status` enum('novo','contatado','qualificado','perdido') NOT NULL DEFAULT 'novo',
	`source` varchar(64) NOT NULL DEFAULT 'site',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `leads_id` PRIMARY KEY(`id`)
);
