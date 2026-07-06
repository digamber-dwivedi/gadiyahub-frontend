export type IdName = {
  id: string;
  name: string;
};

export type Category = IdName & {
  imagePath: string;
};
