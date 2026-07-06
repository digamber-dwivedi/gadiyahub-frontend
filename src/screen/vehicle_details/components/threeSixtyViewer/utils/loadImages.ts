interface ImageItem {
  img: string;
}

export const loadImages = (
  images: ImageItem[],
  callback: (loaded: HTMLImageElement[]) => void
) => {
  const totalFrames = images.length;
  let loaded: HTMLImageElement[] = [];
  let count = 0;

  images.forEach(({ img }, index) => {
    const image = new Image();
    image.src = `https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle/${img}`;
    image.onload = () => {
      loaded[index] = image;
      count++;
      if (count === totalFrames) callback(loaded);
    };
  });
};
