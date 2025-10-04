"use strict";

/*
 * Defined the Mongoose Schema and return a Model for a Photo
 */

/* jshint node: true */

import mongoose, { Schema, Document, Types } from 'mongoose';

// Define the Comment interface
export interface IComment extends Document {
  comment: string;
  date_time: Date;
  user_id: Types.ObjectId;
}

/*
 * Photo can have comments and we stored them in the Photo object itself using
 * this Schema:
 */
const commentSchema = new Schema<IComment>({
    comment: { type: String, required: true },     // The text of the comment.
    date_time: { type: Date, default: Date.now }, // The date and time when the comment was created.
    user_id: { type: Schema.Types.ObjectId, required: true, ref: 'User' },    // 	The ID of the user who created the comment.
    // A specific data type that is used to store unique
    //  identifiers for documents within a MongoDB collection,
    //
    // Also to create a relationship between different collections.
});

// Define the Photo interface
export interface IPhoto extends Document {
  file_name: string;
  date_time: Date;
  user_id: Types.ObjectId;
  comments: IComment[];
  likes: Types.ObjectId[];
}

// create a schema for Photo
const photoSchema = new Schema<IPhoto>({
    file_name: { type: String, required: true }, // 	Name of a file containing the actual photo (in the directory project6/images).
    date_time: { type: Date, default: Date.now }, // 	The date and time when the photo was added to the database
    user_id: { type: Schema.Types.ObjectId, required: true, ref: 'User' }, // The ID of the user who created the photo.
    comments: [commentSchema], // Array of comment objects representing the comments made on this photo.
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],        // Array of likes by which user ID  (Author: )
});

// the schema is useless so far
// we need to create a model using it
const Photo = mongoose.model<IPhoto>('Photo', photoSchema);

// make this available to our photos in our Node applications
export default Photo;
