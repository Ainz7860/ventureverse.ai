variable "aws_region" {
  description = "AWS region to deploy the resources"
  type        = string
  default     = "us-east-1"
}

variable "instance_type" {
  description = "EC2 instance type (t2.micro or t3.micro for Free Tier)"
  type        = string
  default     = "t3.micro" # ap-south-1 typically uses t3.micro for Free Tier
}

variable "key_name" {
  description = "Name of the existing SSH key pair in AWS to allow SSH access to the EC2 instance"
  type        = string
}

variable "s3_bucket_name" {
  description = "Name of the S3 bucket for document storage. Must be globally unique."
  type        = string
  # Recommend changing this in terraform.tfvars as it must be globally unique
  default     = "venture-doc-pratham-2026"
}
