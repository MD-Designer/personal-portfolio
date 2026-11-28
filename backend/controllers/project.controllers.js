import { success, url } from "zod";
import Project from "../models/project.model.js";
import { uploadImage, deleteImage } from "../services/image.service.js";
// Convert multipart form data into arrays
const parseArray = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) return value;

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return value.split(",").map((item) => item.trim());
  }
};

// Convert string booleans into actual booleans
const parseBoolean = (value) => value === true || value === "true";

export const createProject = async (req, res) => {
  const uploadedFiles = [];
  try {
    const {
      title,
      slug,
      description,
      technologies,
      liveUrl,
      githubUrl,
      category,
      featured,
      published,
    } = req.body;

    // upload thumbnail
    let thumbnail = null;

    if (req.files?.thumbnail?.[0]) {
      const result = await uploadImage(req.files.thumbnail[0]);

      thumbnail = {
        url: result.url,
        fileId: result.fileId,
      };
      uploadedFiles.push(result.fileId);
    }

    // upload images
    const images = [];
    if (req.files?.images) {
      for (const file of req.files.images) {
        const result = await uploadImage(file);

        images.push({
          url: result.url,
          fileId: result.fileId,
        });
        uploadedFiles.push(result.fileId);
      }
    }

    // create project in mongoDb
    const project = await Project.create({
      title,
      slug,
      description,
      thumbnail,
      images,
      technologies: parseArray(technologies),
      liveUrl,
      githubUrl,
      category,
      featured: parseBoolean(featured),
      published: parseBoolean(published),
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    // Cleanup uploaded images if project creation fails
    await Promise.allSettled(
      uploadedFiles.map((fileId) => deleteImage(fileId)),
    );

    console.error("Create Project Error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Project slug already exists",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create project",
    });
  }
};

export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ published: true }).sort("-createdAt");

    res.status(200).json({
      success: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    console.log("Error in getProject controller:", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getProjectBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const project = await Project.findOne({ slug, published: true });
    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }
    res.status(200).json({
      success: true,
      project,
    });
  } catch (error) {
    console.log("Error in getProjectBySlug controller:", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const updateProject = async (req, res) => {
  try {
    const {
      title,
      description,
      liveUrl,
      githubUrl,
      technologies,
      category,
      featured,
      published,
    } = req.body;
    const { slug } = req.params;

    const project = await Project.findOne({ slug });

    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }

    // فقط فیلدهایی که فرستاده شدن آپدیت می‌شن
    const updateData = {};

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (liveUrl !== undefined) updateData.liveUrl = liveUrl;
    if (githubUrl !== undefined) updateData.githubUrl = githubUrl;
    if (category !== undefined) updateData.category = category;
    if (technologies !== undefined) {
      updateData.technologies = parseArray(technologies);
    }
    if (featured !== undefined) updateData.featured = parseBoolean(featured);
    if (published !== undefined) updateData.published = parseBoolean(published);

    // آپدیت thumbnail
    if (req.files?.thumbnail?.[0]) {
      const result = await uploadImage(req.files.thumbnail[0]);

      if (project.thumbnail?.fileId) {
        await deleteImage(project.thumbnail.fileId);
      }

      updateData.thumbnail = {
        url: result.url,
        fileId: result.fileId,
      };
    }

    const updatedProject = await Project.findByIdAndUpdate(
      project._id,
      updateData,
      { new: true, runValidators: true },
    );

    res.status(200).json({
      success: true,
      project: updatedProject,
    });
  } catch (error) {
    console.log("Error in updateProject controller:", error.message);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { slug } = req.params;

    const project = await Project.findOne({ slug });

    if (!project) {
      return res
        .status(404)
        .json({ success: false, message: "Project not found" });
    }

    // جمع کردن fileId همه‌ی عکس‌ها
    const fileIds = [];

    if (project.thumbnail?.fileId) {
      fileIds.push(project.thumbnail.fileId);
    }

    if (project.images?.length) {
      project.images.forEach((img) => {
        if (img.fileId) fileIds.push(img.fileId);
      });
    }

    // حذف پروژه از دیتابیس
    await Project.findByIdAndDelete(project._id);

    // حذف عکس‌ها از ImageKit (اگه یکی خطا داد، بقیه ادامه پیدا می‌کنن)
    await Promise.allSettled(fileIds.map((fileId) => deleteImage(fileId)));

    res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
    
  } catch (error) {
    console.log("Error in deleteProject controller:", error.message);

    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
