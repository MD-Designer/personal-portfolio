import { useCallback, useEffect, useRef, useState } from "react";
import { Plus, Pencil, Trash2, ImagePlus, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import useProject from "../../hooks/useProject";
import { createProject } from "../../api/projects";
import { projectSchema } from "../../schemas/projectSchema";
import Modal from "../../components/admin/Modal";

const inputClass =
  "mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-transparent focus:ring-2 focus:ring-pink-500 focus:outline-none dark:border-white/10 dark:bg-white/5 dark:text-gray-200 dark:placeholder:text-slate-500";

const labelClass = "block text-sm text-slate-700 dark:text-gray-200";

const checkLabelClass =
  "flex items-center gap-2 text-sm text-slate-700 dark:text-gray-200";

const MAX_SIZE = 5 * 1024 * 1024; // 5MB

const FieldError = ({ error }) =>
  error ? (
    <p className="mt-1 text-sm text-red-500 dark:text-red-400">
      {error.message}
    </p>
  ) : null;

const Products = () => {
  const [open, setOpen] = useState(false);
  const [thumbFile, setThumbFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileRef = useRef(null);
  const queryClient = useQueryClient();
  const { data: projects, isPending, isError } = useProject();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      liveUrl: "",
      githubUrl: "",
      category: "Full Stack",
      technologies: "",
      featured: false,
      published: false,
    },
  });

  // آزاد کردن آدرس پیش‌نمایش وقتی عوض یا پاک می‌شه
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const clearThumb = () => {
    setThumbFile(null);
    setPreview(null);
  };

  const handleClose = useCallback(() => {
    reset();
    setThumbFile(null);
    setPreview(null);
    setOpen(false);
  }, [reset]);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // تا بشه همون فایل رو دوباره انتخاب کرد
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    if (file.size > MAX_SIZE) {
      toast.error("Image must be under 5MB");
      return;
    }

    setThumbFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const { mutate, isPending: isCreating } = useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project created");
      handleClose();
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Could not create project");
    },
  });

  const onSubmit = (values) => {
    const formData = new FormData();

    formData.append("title", values.title);
    formData.append("slug", values.slug);
    formData.append("description", values.description);
    formData.append("liveUrl", values.liveUrl);
    formData.append("githubUrl", values.githubUrl);
    formData.append("category", values.category);
    formData.append("featured", String(values.featured));
    formData.append("published", String(values.published));

    // آرایه رو به‌صورت JSON می‌فرستیم
    const technologies = values.technologies
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    formData.append("technologies", JSON.stringify(technologies));

    if (thumbFile) formData.append("thumbnail", thumbFile);

    mutate(formData);
  };

  return (
    <div className="space-y-8">
      {/* هدر صفحه */}
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif text-3xl font-bold text-slate-900 dark:text-white">
          Projects
        </h1>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-linear-to-r from-pink-500 to-violet-500 px-5 py-2.5 font-semibold text-white shadow-[0_0_20px_rgba(236,72,153,0.35)] transition-transform hover:scale-105 active:scale-95"
        >
          <Plus className="size-5" />
          Add project
        </button>
      </div>

      {/* مودال ساخت پروژه */}
      <Modal
        open={open}
        onClose={handleClose}
        title="Add new project"
        footer={
          <>
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="project-form"
              disabled={isCreating}
              className="rounded-xl bg-linear-to-r from-pink-500 to-violet-500 px-6 py-2.5 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isCreating ? "Creating..." : "Create project"}
            </button>
          </>
        }
      >
        <form
          id="project-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid gap-5 md:grid-cols-2"
        >
          <div>
            <label htmlFor="title" className={labelClass}>
              Title
            </label>
            <input
              id="title"
              type="text"
              placeholder="E-Commerce App"
              className={inputClass}
              {...register("title")}
            />
            <FieldError error={errors.title} />
          </div>

          <div>
            <label htmlFor="slug" className={labelClass}>
              Slug
            </label>
            <input
              id="slug"
              type="text"
              placeholder="e-commerce-app"
              className={inputClass}
              {...register("slug")}
            />
            <FieldError error={errors.slug} />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="description" className={labelClass}>
              Description
            </label>
            <textarea
              id="description"
              rows={4}
              placeholder="What does this project do?"
              className={inputClass}
              {...register("description")}
            />
            <FieldError error={errors.description} />
          </div>

          {/* عکس */}
          <div className="md:col-span-2">
            <span className={labelClass}>Thumbnail</span>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />

            {preview ? (
              <div className="relative mt-1 w-fit">
                <img
                  src={preview}
                  alt="Thumbnail preview"
                  className="h-32 w-48 rounded-xl border border-slate-300 object-cover dark:border-white/10"
                />
                <button
                  type="button"
                  onClick={clearThumb}
                  aria-label="Remove image"
                  className="absolute -top-2 -right-2 rounded-full bg-red-500 p-1 text-white shadow"
                >
                  <X className="size-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-1 flex h-32 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 text-slate-500 transition-colors hover:border-pink-500 hover:text-pink-500 dark:border-white/15 dark:text-slate-400"
              >
                <ImagePlus className="size-7" />
                <span className="text-sm">Click to choose an image</span>
              </button>
            )}
          </div>

          <div>
            <label htmlFor="liveUrl" className={labelClass}>
              Live URL
            </label>
            <input
              id="liveUrl"
              type="url"
              placeholder="https://..."
              className={inputClass}
              {...register("liveUrl")}
            />
            <FieldError error={errors.liveUrl} />
          </div>

          <div>
            <label htmlFor="githubUrl" className={labelClass}>
              GitHub URL
            </label>
            <input
              id="githubUrl"
              type="url"
              placeholder="https://github.com/..."
              className={inputClass}
              {...register("githubUrl")}
            />
            <FieldError error={errors.githubUrl} />
          </div>

          <div>
            <label htmlFor="category" className={labelClass}>
              Category
            </label>
            <select
              id="category"
              className={inputClass}
              {...register("category")}
            >
              <option value="Full Stack" className="bg-white dark:bg-slate-900">
                Full Stack
              </option>
              <option value="Frontend" className="bg-white dark:bg-slate-900">
                Frontend
              </option>
              <option value="Backend" className="bg-white dark:bg-slate-900">
                Backend
              </option>
            </select>
          </div>

          <div>
            <label htmlFor="technologies" className={labelClass}>
              Technologies
            </label>
            <input
              id="technologies"
              type="text"
              placeholder="React, Node.js, MongoDB"
              className={inputClass}
              {...register("technologies")}
            />
          </div>

          <div className="flex gap-6 md:col-span-2">
            <label className={checkLabelClass}>
              <input
                type="checkbox"
                className="size-4 accent-pink-500"
                {...register("featured")}
              />
              Featured
            </label>
            <label className={checkLabelClass}>
              <input
                type="checkbox"
                className="size-4 accent-pink-500"
                {...register("published")}
              />
              Published
            </label>
          </div>
        </form>
      </Modal>

      {/* جدول */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 dark:shadow-none">
        <h2 className="font-serif text-xl font-bold text-slate-900 dark:text-white">
          All projects
        </h2>

        {isPending && (
          <p className="mt-4 text-slate-600 dark:text-slate-400">Loading...</p>
        )}
        {isError && (
          <p className="mt-4 text-red-500 dark:text-red-400">
            Could not load projects.
          </p>
        )}
        {projects?.length === 0 && (
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            No projects yet.
          </p>
        )}

        {projects?.length > 0 && (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-150 text-left text-sm">
              <thead className="border-b border-slate-200 text-slate-500 dark:border-white/10 dark:text-slate-400">
                <tr>
                  <th className="py-3 pr-4 font-medium">Image</th>
                  <th className="py-3 pr-4 font-medium">Title</th>
                  <th className="py-3 pr-4 font-medium">Category</th>
                  <th className="py-3 pr-4 font-medium">Status</th>
                  <th className="py-3 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr
                    key={p._id}
                    className="border-b border-slate-100 dark:border-white/5"
                  >
                    <td className="py-3 pr-4">
                      {p.thumbnail?.url ? (
                        <img
                          src={p.thumbnail.url}
                          alt={p.title}
                          className="size-10 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="size-10 rounded-lg bg-slate-200 dark:bg-white/10" />
                      )}
                    </td>
                    <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                      {p.title}
                    </td>
                    <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                      {p.category}
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          p.published
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/15 dark:text-yellow-300"
                        }`}
                      >
                        {p.published ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          aria-label={`Edit ${p.title}`}
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:text-pink-500 dark:border-white/10 dark:text-slate-300 dark:hover:text-pink-400"
                        >
                          <Pencil className="size-4" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${p.title}`}
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:text-red-500 dark:border-white/10 dark:text-slate-300 dark:hover:text-red-400"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default Products;