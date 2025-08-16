"use client";
import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCookies } from "react-cookie";
import axios from "axios";
import { categories } from "../../../utils/categories";
import { saudiCities } from "../../../utils/ukCities";
import { ADD_GIG_ROUTE } from "../../../utils/constants";

function Toast({ message, type, onClose }) {
  React.useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`fixed top-5 right-5 p-4 rounded-lg shadow-lg z-50 ${
        type === "error" ? "bg-red-500 text-white" : "bg-green-500 text-white"
      }`}
    >
      {message}
    </div>
  );
}

function ImageUpload({ files, setFile }) {
  const [dragActive, setDragActive] = useState(false);
  const [previews, setPreviews] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setPreviews(newPreviews);
    return () => {
      newPreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [files]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files).filter((file) =>
        file.type.startsWith("image/")
      );
      setFile((prev) => [...prev, ...newFiles]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      const newFiles = Array.from(e.target.files).filter((file) =>
        file.type.startsWith("image/")
      );
      setFile((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (fileToRemove) => {
    setFile(files.filter((file) => file !== fileToRemove));
  };

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
        dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-gray-50"
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      aria-label="منطقة إسقاط الصور"
    >
      <input
        type="file"
        ref={inputRef}
        onChange={handleChange}
        multiple
        accept="image/*"
        className="hidden"
      />
      <p className="text-gray-700 mb-2">
        اسحب وأفلت الصور هنا، أو انقر لاختيار الصور
      </p>
      <button
        type="button"
        onClick={() => inputRef.current.click()}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        اختر الصور
      </button>
      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-4">
          {files.map((file, index) => (
            <div key={index} className="relative">
              <img
                src={previews[index]}
                alt={file.name}
                className="w-full h-32 object-cover rounded"
              />
              <button
                onClick={() => removeFile(file)}
                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs"
              >
                X
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function CreateGigs() {
  const [cookies] = useCookies();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [files, setFile] = useState([]);
  const [features, setFeatures] = useState([]);
  const [locations, setLocations] = useState([]);
  const [notAvailableDates, setNotAvailableDates] = useState([]);
  const [developments, setDevelopments] = useState([]);
  const [currentDevelopment, setCurrentDevelopment] = useState({
    title: "",
    description: "",
    price: 0,
    deliveryTime: 0,
  });
  const [data, setData] = useState({
    title: "",
    category: "",
    description: "",
    deliveryTime: 0,
    revisions: 0,
    feature: "",
    price: 0,
    shortDesc: "",
    selectedLocation: "",
  });

  const inputClassName =
    "block p-4 w-full text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500";
  const labelClassName = "mb-2 text-lg font-medium text-gray-900";

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const addFeature = () => {
    if (data.feature) {
      setFeatures([...features, data.feature]);
      setData({ ...data, feature: "" });
    }
  };

  const removeFeature = (index) => {
    const clonedFeatures = [...features];
    clonedFeatures.splice(index, 1);
    setFeatures(clonedFeatures);
  };

  const addLocation = () => {
    if (data.selectedLocation && !locations.includes(data.selectedLocation)) {
      setLocations([...locations, data.selectedLocation]);
      setData({ ...data, selectedLocation: "" });
    }
  };

  const removeLocation = (index) => {
    const updatedLocations = [...locations];
    updatedLocations.splice(index, 1);
    setLocations(updatedLocations);
  };

  const addNotAvailableDate = (dateString) => {
    if (dateString && !notAvailableDates.includes(dateString)) {
      setNotAvailableDates([...notAvailableDates, dateString]);
    }
  };

  const removeNotAvailableDate = (index) => {
    const updatedDates = [...notAvailableDates];
    updatedDates.splice(index, 1);
    setNotAvailableDates(updatedDates);
  };

  const handleDevelopmentChange = (e) => {
    setCurrentDevelopment({
      ...currentDevelopment,
      [e.target.name]: e.target.value,
    });
  };

  const addDevelopment = () => {
    if (
      currentDevelopment.title &&
      currentDevelopment.description &&
      currentDevelopment.price > 0 &&
      currentDevelopment.deliveryTime > 0
    ) {
      setDevelopments([...developments, { ...currentDevelopment }]);
      setCurrentDevelopment({
        title: "",
        description: "",
        price: 0,
        deliveryTime: 0,
      });
    }
  };

  const removeDevelopment = (index) => {
    const updatedDevelopments = [...developments];
    updatedDevelopments.splice(index, 1);
    setDevelopments(updatedDevelopments);
  };

  const addGig = async () => {
    try {
      setLoading(true);
      const {
        category,
        description,
        price,
        revisions,
        deliveryTime,
        title,
        shortDesc,
      } = data;

      if (
        !category ||
        !description ||
        !title ||
        features.length === 0 ||
        files.length === 0 ||
        price <= 0 ||
        shortDesc.length === 0 ||
        revisions <= 0 ||
        deliveryTime <= 0 ||
        locations.length === 0
      ) {
        const missingFields = [];
        if (!category) missingFields.push("الفئة");
        if (!description) missingFields.push("الوصف");
        if (!title) missingFields.push("العنوان");
        if (features.length === 0) missingFields.push("الميزات");
        if (files.length === 0) missingFields.push("صور");
        if (price <= 0) missingFields.push("السعر");
        if (shortDesc.length === 0) missingFields.push("الوصف القصير");
        if (revisions <= 0) missingFields.push("التعديلات");
        if (deliveryTime <= 0) missingFields.push("وقت التسليم");
        if (locations.length === 0) missingFields.push("المواقع");

        setNotification({
          message: `يرجى ملء جميع الحقول المطلوبة: ${missingFields.join("، ")}`,
          type: "error",
        });
        setLoading(false);
        return;
      }

      const formData = new FormData();
      files.forEach((file) => formData.append("images", file));
      formData.append("title", title);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("locations", JSON.stringify(locations));
      features.forEach((feature) => formData.append("features[]", feature));
      formData.append("price", price.toString());
      formData.append("revisions", revisions.toString());
      formData.append("deliveryTime", deliveryTime.toString());
      formData.append("shortDesc", shortDesc);
      if (notAvailableDates.length > 0)
        formData.append("notAvailableDates", JSON.stringify(notAvailableDates));
      if (developments.length > 0)
        formData.append("developments", JSON.stringify(developments));

      const response = await axios.post(ADD_GIG_ROUTE, formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${cookies.jwt}`,
        },
      });

      if (response.status === 201) {
        setNotification({ message: "تم إنشاء الخدمة بنجاح", type: "success" });
        setTimeout(() => router.push("/seller/gigs"), 1000);
      } else {
        setNotification({
          message: "استجابة غير متوقعة من الخادم",
          type: "error",
        });
      }
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || error.message || "فشل في إنشاء الخدمة";
      setNotification({ message: errorMsg, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] my-20 px-4 md:px-32" dir="rtl">
      <div className="bg-white p-8 rounded-lg shadow-2xl max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl text-gray-900 mb-5">
          إنشاء خدمة جديدة
        </h1>
        <h3 className="text-2xl md:text-3xl text-gray-900 mb-8">
          أدخل التفاصيل لإنشاء الخدمة
        </h3>

        {notification && (
          <Toast
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}

        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="title" className={labelClassName}>
                عنوان الخدمة
              </label>
              <input
                name="title"
                value={data.title}
                onChange={handleChange}
                type="text"
                id="title"
                className={inputClassName}
                placeholder="مثال: سأقوم بشيء أنا جيد فيه حقًا"
                required
              />
            </div>
            <div>
              <label htmlFor="categories" className={labelClassName}>
                اختر فئة
              </label>
              <select
                id="categories"
                className={inputClassName}
                name="category"
                onChange={handleChange}
                value={data.category}
              >
                <option value="">اختر فئة</option>
                {categories.map(({ name }) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="locations" className={labelClassName}>
              المواقع المتاحة
            </label>
            <div className="flex gap-3 items-center mb-3">
              <select
                id="locations"
                className={inputClassName}
                name="selectedLocation"
                onChange={handleChange}
                value={data.selectedLocation}
              >
                <option value="">اختر المدينة</option>
                {saudiCities
                  .filter((city) => !locations.includes(city))
                  .map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
              </select>
              <button
                type="button"
                className="bg-blue-600 text-white px-4 py-[14px] rounded hover:bg-blue-700 transition"
                onClick={addLocation}
                disabled={!data.selectedLocation}
              >
                إضافة
              </button>
            </div>
            {locations.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {locations.map((location, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {location}
                    <button
                      type="button"
                      onClick={() => removeLocation(index)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label htmlFor="description" className={labelClassName}>
              وصف الخدمة
            </label>
            <textarea
              id="description"
              className="block p-4 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              placeholder="اكتب وصفًا مفصلاً"
              name="description"
              value={data.description}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="delivery" className={labelClassName}>
                وقت التسليم (أيام)
              </label>
              <input
                type="number"
                className={inputClassName}
                id="delivery"
                name="deliveryTime"
                value={data.deliveryTime}
                onChange={handleChange}
                placeholder="أدخل وقت التسليم"
                min="1"
              />
            </div>
            <div>
              <label htmlFor="revision" className={labelClassName}>
                التعديلات
              </label>
              <input
                type="number"
                id="revision"
                className={inputClassName}
                placeholder="عدد التعديلات"
                name="revisions"
                value={data.revisions}
                onChange={handleChange}
                min="1"
              />
            </div>
          </div>

          <div>
            <label htmlFor="notAvailableDates" className={labelClassName}>
              التواريخ غير المتاحة (اختياري)
            </label>
            <div className="flex gap-3 items-center mb-3">
              <input
                type="date"
                className={inputClassName}
                onChange={(e) => addNotAvailableDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
            {notAvailableDates.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {notAvailableDates.map((date, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-2 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                  >
                    {new Date(date).toISOString().split("T")[0]}
                    <button
                      type="button"
                      onClick={() => removeNotAvailableDate(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

         

          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            <div>
              <label htmlFor="features" className={labelClassName}>
                الميزات
              </label>
              <div className="flex gap-3 mb-3">
                <input
                  type="text"
                  id="features"
                  className={inputClassName}
                  placeholder="أدخل ميزة"
                  name="feature"
                  value={data.feature}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                  onClick={addFeature}
                >
                  إضافة
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {features.map((feature, index) => (
                  <span
                    key={index}
                    className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full text-sm"
                  >
                    {feature}
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <div>
              <label className={labelClassName}>صور الخدمة</label>
              <ImageUpload files={files} setFile={setFile} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="shortDesc" className={labelClassName}>
                وصف قصير
              </label>
              <input
                type="text"
                className={inputClassName}
                id="shortDesc"
                placeholder="أدخل وصفًا قصيرًا"
                name="shortDesc"
                value={data.shortDesc}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="price" className={labelClassName}>
                السعر (ريال سعودي)
              </label>
              <input
                type="number"
                className={inputClassName}
                id="price"
                placeholder="أدخل السعر"
                name="price"
                value={data.price}
                onChange={handleChange}
                min="1"
              />
            </div>
          </div>
          <div>
            <label className={labelClassName}>تطوير الخدمة (اختياري)</label>
            <div className="border rounded-lg p-4 bg-gray-50 mt-[5px]">
              <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mb-4">
                <div>
                  <label>عنوان التطوير</label>
                  <input
                    type="text"
                    placeholder="عنوان التطوير"
                    className={inputClassName}
                    name="title"
                    value={currentDevelopment.title}
                    onChange={handleDevelopmentChange}
                  />
                </div>

                <div>
                  <label>السعر الاضافي</label>
                  <input
                    type="number"
                    placeholder="السعر"
                    className={inputClassName}
                    name="price"
                    value={currentDevelopment.price}
                    onChange={handleDevelopmentChange}
                    min="1"
                  />
                </div>

                <div>
                  <label>الوصف</label>
                  <textarea
                    placeholder="وصف التطوير"
                    className="block p-4 w-full text-sm text-gray-900 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                    name="description"
                    value={currentDevelopment.description}
                    onChange={handleDevelopmentChange}
                    rows="3"
                  />
                </div>
                <div>
                  <label>الوقت الاضافي</label>
                  <input
                    type="number"
                    placeholder="وقت التسليم (أيام)"
                    className={inputClassName}
                    name="deliveryTime"
                    value={currentDevelopment.deliveryTime}
                    onChange={handleDevelopmentChange}
                    min="1"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={addDevelopment}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              >
                إضافة تطوير
              </button>
            </div>
            {developments.length > 0 && (
              <div className="mt-4 space-y-2">
                {developments.map((dev, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-4 bg-white flex justify-between items-start"
                  >
                    <div>
                      <h5 className="font-medium">{dev.title}</h5>
                      <p className="text-sm text-gray-600">{dev.description}</p>
                      <p className="text-sm text-green-600">
                        السعر: ${dev.price} | التسليم: {dev.deliveryTime} أيام
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeDevelopment(index)}
                      className="text-red-600 hover:text-red-800"
                    >
                      حذف
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <button
            className={`w-full py-3 rounded-lg text-lg font-semibold transition ${
              loading
                ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                : "bg-zinc-700 text-white hover:bg-zinc-800"
            }`}
            type="button"
            onClick={addGig}
            disabled={loading}
          >
            {loading ? "جاري الإنشاء..." : "إنشاء الخدمة"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateGigs;
