"use strict";

/* jshint node: true */

// grab the things we need
import mongoose, { Schema, Document } from 'mongoose';

// Define the SchemaInfo interface
export interface ISchemaInfo extends Document {
  version: number;
  load_date_time: Date;
}

// create a schema
const schemaInfo = new Schema<ISchemaInfo>({
    version: { type: Number, required: true },
    load_date_time: { type: Date, default: Date.now },
});

// the schema is useless so far
// we need to create a model using it
const SchemaInfo = mongoose.model<ISchemaInfo>('SchemaInfo', schemaInfo);

// make this available 
export default SchemaInfo;
