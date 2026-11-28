import imagekit from "../config/imagekit.js";

export const uploadImage = async (file) => {
  const result = await imagekit.upload({
    file: file.buffer,
    fileName: `${Date.now()}-${file.originalname}`,
    folder: "/mileon/projects",
  });

  return {
    url: result.url,
    fileId: result.fileId,
  };
};

export const deleteImage = async (fileId) => {
  return await imagekit.deleteFile(fileId);
};
