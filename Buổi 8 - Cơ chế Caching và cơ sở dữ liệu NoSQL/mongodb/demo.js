const fs = require("fs");

const socialDb = db.getSiblingDB("buoi8_social_db");

if (!socialDb.getCollectionNames().includes("posts")) {
    socialDb.createCollection("posts", {
        validator: {
            $jsonSchema: {
                bsonType: "object",
                required: [
                    "id",
                    "title",
                    "content",
                    "author_id",
                    "created_at",
                    "tags",
                    "likes",
                    "comments"
                ],
                properties: {
                    comments: {
                        bsonType: "array",
                        maxItems: 50
                    }
                }
            }
        }
    });
}

socialDb.posts.createIndex(
    { id: 1 },
    { unique: true }
);

const post = EJSON.parse(
    fs.readFileSync("/tmp/post.json", "utf8")
);

socialDb.posts.replaceOne(
    { id: post.id },
    post,
    { upsert: true }
);

print("=== POST DOCUMENT ===");

printjson(
    socialDb.posts.findOne({ id: 1 })
);

const testPost = {
    ...post,
    id: 2,
    title: "Comment limit demonstration",
    comments: []
};

socialDb.posts.replaceOne(
    { id: 2 },
    testPost,
    { upsert: true }
);

const newComments = Array.from(
    { length: 55 },
    (_, index) => ({
        user_id: 200 + index,
        content: `Comment ${index + 1}`,
        created_at: new Date(
            Date.UTC(2026, 11, 26, 12, 0, index)
        )
    })
);

socialDb.posts.updateOne(
    { id: 2 },
    {
        $push: {
            comments: {
                $each: newComments,
                $sort: { created_at: -1 },
                $slice: 50
            }
        }
    }
);

const result = socialDb.posts.findOne({ id: 2 });

print("=== COMMENT LIMIT TEST ===");

printjson({
    submittedComments: 55,
    storedComments: result.comments.length,
    newestComment: result.comments[0].content,
    oldestStoredComment: result.comments[49].content
});

if (result.comments.length !== 50) {
    throw new Error("Comment limit test failed");
}

print("COMMENT LIMIT TEST PASSED");
