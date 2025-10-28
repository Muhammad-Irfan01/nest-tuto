import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BookMarkDocument = HydratedDocument<BookMark>;

@Schema({ timestamps: true })
export class BookMark {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  link: string;

  @Prop()
  description: string;
}

export const BookMarkSchema = SchemaFactory.createForClass(BookMark);
