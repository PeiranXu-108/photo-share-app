"use strict";
/*
 *  Defined the Mongoose Schema and return a Model for a User
 */
/* jshint node: true */

import mongoose, { Schema, Document } from 'mongoose';

// Define the User interface
export interface IUser extends Document {
  first_name: string;
  last_name: string;
  location?: string;
  description?: string;
  occupation?: string;
  login_name: string;
  password_digest: string;
  salt: string;
  total_likes: number;
}

// create a schema
const userSchema = new Schema<IUser>({
    first_name: { type: String, required: true },  // First name of the user.
    last_name: { type: String, required: true },   // Last name of the user.
    location: { type: String },    // Location  of the user.
    description: { type: String }, // A brief user description
    occupation: { type: String },  // Occupation of the user.
    login_name: { type: String, required: true },  // Identifier the user will type when logging in
    password_digest: { type: String, required: true },   // SHA-1 hashed password for the user
    salt: { type: String, required: true },        // random calculated characters as salt for password
    total_likes: { type: Number, default: 0 }, // total number of likes a user has 
});

// the schema is useless so far
// we need to create a model using it
const User = mongoose.model<IUser>('User', userSchema);

// make this available to our users in our Node applications
export default User;
