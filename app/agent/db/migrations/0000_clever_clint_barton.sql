CREATE TABLE `bookings` (
	`id` text PRIMARY KEY NOT NULL,
	`conversation_id` text NOT NULL,
	`created_at` text NOT NULL,
	`proposed_time_1` text NOT NULL,
	`proposed_time_2` text,
	`proposed_time_3` text,
	`user_name` text NOT NULL,
	`user_email` text NOT NULL,
	`user_company` text,
	`user_role` text,
	`user_audience` text NOT NULL,
	`user_situation` text NOT NULL,
	`status` text DEFAULT 'pending' NOT NULL,
	FOREIGN KEY (`conversation_id`) REFERENCES `conversations`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `conversations` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	`status` text DEFAULT 'active' NOT NULL,
	`user_email` text,
	`user_name` text,
	`user_audience` text,
	`visitor_ip_hash` text,
	`user_agent` text
);
--> statement-breakpoint
CREATE TABLE `leads` (
	`id` text PRIMARY KEY NOT NULL,
	`conversation_id` text NOT NULL,
	`created_at` text NOT NULL,
	`user_name` text NOT NULL,
	`user_email` text NOT NULL,
	`user_company` text,
	`user_audience` text,
	`user_situation` text NOT NULL,
	`follow_up_status` text DEFAULT 'new' NOT NULL,
	FOREIGN KEY (`conversation_id`) REFERENCES `conversations`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `messages` (
	`id` text PRIMARY KEY NOT NULL,
	`conversation_id` text NOT NULL,
	`created_at` text NOT NULL,
	`role` text NOT NULL,
	`content` text NOT NULL,
	`tool_call` text,
	FOREIGN KEY (`conversation_id`) REFERENCES `conversations`(`id`) ON UPDATE no action ON DELETE no action
);
