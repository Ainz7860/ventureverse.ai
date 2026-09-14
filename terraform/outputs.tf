output "ec2_public_ip" {
  description = "Public IP address of the EC2 instance"
  value       = aws_instance.ventureverse_app.public_ip
}

output "ec2_public_dns" {
  description = "Public DNS of the EC2 instance"
  value       = aws_instance.ventureverse_app.public_dns
}

output "s3_bucket_name" {
  description = "The name of the created S3 bucket"
  value       = aws_s3_bucket.ventureverse_docs.bucket
}

output "s3_bucket_arn" {
  description = "The ARN of the created S3 bucket"
  value       = aws_s3_bucket.ventureverse_docs.arn
}
