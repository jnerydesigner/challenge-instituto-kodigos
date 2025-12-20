import { createId } from '@paralleldrive/cuid2';

export const generateCuid = (): string => {
  return createId();
};
