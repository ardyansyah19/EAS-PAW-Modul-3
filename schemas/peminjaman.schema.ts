import { z } from "zod";

export const buatPeminjamanSchema = z.object({
  bukuId: z.coerce
    .number()
    .int()
    .positive("bukuId harus berupa angka positif"),
});
