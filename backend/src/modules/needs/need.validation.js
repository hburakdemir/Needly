const { z } = require('zod');

exports.createNeedSchema = z.object({
  title: z.string().min(3, 'Başlık en az 3 karakter olmalı.').max(200),
  description: z.string().min(5, 'Açıklama en az 5 karakter olmalı.')
});
