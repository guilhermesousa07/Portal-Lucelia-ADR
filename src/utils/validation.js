const { z } = require('zod');
const optionalText = (max=5000) => z.string().trim().max(max).optional().nullable();
const courseSchema = z.object({
 title:z.string().trim().min(2).max(180), categoryId:z.string().optional().nullable(),
 category:z.string().max(100).optional().nullable(), description:optionalText(10000), municipality:optionalText(120),
 location:optionalText(180), startDate:z.string().optional().nullable(), endDate:z.string().optional().nullable(),
 schedule:optionalText(180), workload:optionalText(80), instructor:optionalText(160), targetAudience:optionalText(500),
 enrollmentInfo:optionalText(1000), contact:optionalText(180), status:z.enum(['UPCOMING','OPEN','AVAILABLE','FINISHED','CANCELLED']).default('UPCOMING'),
 coverImage:optionalText(500), gallery:z.array(z.string().max(500)).optional().default([]), featured:z.boolean().optional().default(false)
});
const newsSchema=z.object({title:z.string().trim().min(2).max(180),category:optionalText(100),summary:optionalText(500),content:z.string().min(1).max(30000),coverImage:optionalText(500),gallery:z.array(z.string().max(500)).optional().default([]),author:optionalText(160),status:z.enum(['DRAFT','PUBLISHED']).default('DRAFT'),publishedAt:z.string().optional().nullable()});
const activitySchema=z.object({title:z.string().trim().min(2).max(180),description:optionalText(10000),date:z.string().optional().nullable(),municipality:optionalText(120),location:optionalText(180),photos:z.array(z.string().max(500)).optional().default([])});
module.exports={courseSchema,newsSchema,activitySchema};
