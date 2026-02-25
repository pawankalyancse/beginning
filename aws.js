const fs = require('fs');
const { S3Client, ListBucketsCommand, CreateBucketCommand, PutObjectCommand, DeleteObjectCommand, DeleteBucketCommand } = require('@aws-sdk/client-s3');
const credentials = JSON.parse(fs.readFileSync('./credentails.json', 'utf-8'));

const s3 = new S3Client({
    region: 'us-west-2',
    credentials
});

const getS3Buckets = async () => {
    const listCommand = new ListBucketsCommand({});
    const data = await s3.send(listCommand);
    console.dir(data.Buckets);
}

const createS3Bucket = async () => {
    const createCommand = new CreateBucketCommand({
        Bucket: 'test-via-program'
    });
    const data = await s3.send(createCommand);
    console.dir(data);
}

const uploadFile = async () => {
    const fileContent = fs.readFileSync('./node.js', 'utf-8');

    const uploadFileCommand = new PutObjectCommand({
        Bucket: 'test-via-program',
        Key: 'node.js',
        Body: fileContent,
    })

    const data = await s3.send(uploadFileCommand);
    console.dir(data);
}

const deleteFile = async () => {

    const deleteCommand = new DeleteObjectCommand({ Bucket: 'test-via-program', Key: 'node.js' });

    const data = await s3.send(deleteCommand);

    console.dir(data);
}

const deleteBucket = async () => {
    const deleteBucketCommand = new DeleteBucketCommand({Bucket: "test-via-program"});

    const deletedData = await s3.send(deleteBucketCommand);

    console.dir(deletedData);
}

// getS3Buckets();
// createS3Bucket();
// uploadFile();
// deleteFile();
deleteBucket();