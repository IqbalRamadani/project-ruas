ALTER TABLE "exams" ALTER COLUMN "file_path" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "exams" ALTER COLUMN "file_sha256" DROP NOT NULL;