"use client";
import ImageUpload from "../../../components/ImageUpload";
import { categories } from "../../../utils/categories";
import { saudiCities } from "../../../utils/ukCities";
import { EDIT_GIG_DATA, GET_GIG_DATA, HOST } from "../../../utils/constants";
import axios from "axios";
import { useRouter, useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";

function EditGig() {
  const [cookies] = useCookies();
  const router = useRouter();
  const { id: gigId } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputClassName =
    "block p-4 w-full text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500";
  const labelClassName = "mb-2 text-lg font-medium text-gray-900";
  
  const [files, setFile] = useState([]);
  const [features, setfeatures] = useState([]);
  const [feature, setFeature] = useState("");
  const [locations, setLocations] = useState([]); // Changed from single location to array
  const [selectedLocation, setSelectedLocation] = useState(""); // For adding new locations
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
    feature: "",
    revisions: 0,
    price: 0,
    shortDesc: "",
  });

  const removeFeature = (index) => {
    const clonedFeatures = [...features];
    clonedFeatures.splice(index, 1);
    setfeatures(clonedFeatures);
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const addFeature = () => {
    if (feature) {
      setfeatures([...features, feature]);
      setFeature("");
    }
  };

  // Handle locations
  const addLocation = () => {
    if (selectedLocation && !locations.includes(selectedLocation)) {
      setLocations([...locations, selectedLocation]);
      setSelectedLocation("");
    }
  };

  const removeLocation = (index) => {
    const updatedLocations = [...locations];
    updatedLocations.splice(index, 1);
    setLocations(updatedLocations);
  };

  // Handle not available dates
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

  // Handle developments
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

  useEffect(() => {
    const fetchGigData = async () => {
      try {
        const {
          data: { gig },
        } = await axios.get(`${GET_GIG_DATA}/${gigId}`,{
          withCredentials: true,
        });

        setData({
          title: gig.title || "",
          category: gig.category || "",
          description: gig.description || "",
          deliveryTime: gig.deliveryTime || 0,
          revisions: gig.revisions || 0,
          price: gig.price || 0,
          shortDesc: gig.shortDesc || "",
        });
        
        setfeatures(gig.features || []);
        
        // Set locations - handle both old single location and new multiple locations
        if (gig.locations && gig.locations.length > 0) {
          setLocations(gig.locations);
        } else if (gig.location) {
          // Handle backward compatibility with old single location field
          setLocations([gig.location]);
        }
        
        // Set not available dates
        if (gig.notAvailableDates && gig.notAvailableDates.length > 0) {
          const formattedDates = gig.notAvailableDates.map(date => 
            new Date(date).toISOString().split('T')[0]
          );
          setNotAvailableDates(formattedDates);
        }
        
        // Set developments
        if (gig.developments && gig.developments.length > 0) {
          setDevelopments(gig.developments.map(dev => ({
            title: dev.title,
            description: dev.description,
            price: dev.price,
            deliveryTime: dev.deliveryTime,
          })));
        }

        // Handle images
        const fetchPromises = gig.images.map((image) => {
          const url = HOST + "/uploads/" + image;
          const fileName = image;
          return fetch(url).then(async (response) => {
            const contentType = response.headers.get("content-type");
            const blob = await response.blob();
            return new File([blob], fileName, { type: contentType });
          });
        });

        Promise.all(fetchPromises).then((allFiles) => {
          setFile(allFiles);
        });
      } catch (err) {
        console.log(err);
        setError("فشل في تحميل بيانات الخدمة");
      }
    };
    if (gigId) fetchGigData();
  }, [gigId]);

  const editGig = async () => {
    try {
      setLoading(true);
      setError("");
      
      const {
        category,
        description,
        price,
        revisions,
        deliveryTime,
        title,
        shortDesc,
      } = data;

      // Validation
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
        locations.length === 0 // Updated validation for multiple locations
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
        if (locations.length === 0) missingFields.push("المواقع"); // Updated error message
        
        const errorMsg = `يرجى ملء جميع الحقول المطلوبة: ${missingFields.join("، ")}`;
        setError(errorMsg);
        setLoading(false);
        return;
      }

      const formData = new FormData();
      files.forEach((file) => formData.append("images", file));
      
      const gigData = {
        title,
        description,
        category,
        features: JSON.stringify(features),
        price,
        revisions,
        deliveryTime,
        shortDesc,
        locations: JSON.stringify(locations), // Send as JSON string for multiple locations
        notAvailableDates: JSON.stringify(notAvailableDates),
        developments: JSON.stringify(developments),
      };

      const response = await axios.put(
        `${EDIT_GIG_DATA}/${gigId}`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${cookies.jwt}`,
          },
          params: gigData,
        }
      );
      
      if (response.status === 200) {
        router.push("/seller/gigs");
      }
    } catch (error) {
      console.error("Error updating gig:", error);
      setError(
        error.response?.data?.message || 
        error.response?.data || 
        error.message || 
        "فشل في تحديث الخدمة"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] my-20 px-32" dir="rtl">
      <h1 className="text-6xl text-gray-900 mb-5">تعديل الخدمة</h1>
      <h3 className="text-3xl text-gray-900 mb-5">
        أدخل التفاصيل لتعديل الخدمة
      </h3>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-5">
          {error}
        </div>
      )}
      
      <form action="" className="flex flex-col gap-5 mt-10">
        <div className="grid grid-cols-2 gap-11">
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
              placeholder="مثال: سأقوم بشيء أنا جيد جدًا فيه"
              required
            />
          </div>
          <div>
            <label htmlFor="categories" className={labelClassName}>
              اختر فئة
            </label>
            <select
              id="categories"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-4"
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

        {/* Multiple Locations Section */}
        <div>
          <label htmlFor="locations" className={labelClassName}>
            المواقع *
          </label>
          <div className="flex gap-3 items-center mb-3">
            <select
              id="locations"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-4"
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
            >
              <option value="">اختر مدينة لإضافتها</option>
              {saudiCities
                .filter(city => !locations.includes(city)) // Don't show already selected cities
                .map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
            </select>
            <button
              type="button"
              onClick={addLocation}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 whitespace-nowrap"
              disabled={!selectedLocation}
            >
              إضافة موقع
            </button>
          </div>
          
          {/* Display selected locations */}
          {locations.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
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
          
          <p className="text-sm text-gray-600">
            {locations.length === 0 
              ? "يجب إضافة موقع واحد على الأقل" 
              : `تم إضافة ${locations.length} موقع`}
          </p>
        </div>

        <div>
          <label htmlFor="description" className={labelClassName}>
            وصف الخدمة
          </label>
          <textarea
            id="description"
            className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
            placeholder="اكتب وصفًا قصيرًا"
            name="description"
            value={data.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="grid grid-cols-2 gap-11">
          <div>
            <label htmlFor="delivery" className={labelClassName}>
              وقت التسليم
            </label>
            <input
              type="number"
              className={inputClassName}
              id="delivery"
              name="deliveryTime"
              value={data.deliveryTime}
              onChange={handleChange}
              placeholder="أدنى وقت للتسليم"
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
              placeholder="الحد الأقصى لعدد التعديلات"
              name="revisions"
              value={data.revisions}
              onChange={handleChange}
              min="1"
            />
          </div>
        </div>

        {/* Not Available Dates Section */}
        <div>
          <label htmlFor="notAvailableDates" className={labelClassName}>
            التواريخ غير المتاحة (اختياري)
          </label>
          <div className="flex gap-3 items-center mb-3">
            <input
              type="date"
              className={inputClassName}
              onChange={(e) => addNotAvailableDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
            <span className="text-sm text-gray-600">أضف التواريخ التي لن تكون متاحًا فيها</span>
          </div>
          {notAvailableDates.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {notAvailableDates.map((date, index) => (
                <span
                  key={index}
                  className="flex items-center gap-2 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                >
                  {new Date(date).toISOString().split('T')[0]}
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

        {/* Developments Section */}
        <div>
          <label className={labelClassName}>
            تطوير الخدمة (اختياري)
          </label>
          <div className="border rounded-lg p-4 bg-gray-50">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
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
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <textarea
                  placeholder="وصف التطوير"
                  className="block p-2.5 w-full text-sm text-gray-900 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                  name="description"
                  value={currentDevelopment.description}
                  onChange={handleDevelopmentChange}
                  rows="3"
                />
              </div>
              <div>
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
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              إضافة تطوير
            </button>
          </div>

          {developments.length > 0 && (
            <div className="mt-4">
              <h4 className="font-medium mb-2">التطويرات المضافة:</h4>
              {developments.map((dev, index) => (
                <div key={index} className="border border-gray-200 rounded p-3 mb-2 bg-white">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h5 className="font-medium">{dev.title}</h5>
                      <p className="text-sm text-gray-600 mt-1">{dev.description}</p>
                      <div className="flex gap-4 mt-2 text-sm">
                        <span className="text-green-600">السعر: ${dev.price}</span>
                        <span className="text-blue-600">التسليم: {dev.deliveryTime} أيام</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeDevelopment(index)}
                      className="text-red-600 hover:text-red-800 ml-2"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-11">
          <div>
            <label htmlFor="features" className={labelClassName}>
              الميزات
            </label>
            <div className="flex gap-3 items-center mb-5">
              <input
                type="text"
                id="features"
                className={inputClassName}
                placeholder="أدخل اسم الميزة"
                value={feature}
                onChange={(e) => setFeature(e.target.value)}
              />
              <button
                type="button"
                className="focus:outline-none text-white bg-blue-700 hover:bg-blue-800 font-medium text-lg px-10 py-3 rounded-md"
                onClick={addFeature}
              >
                إضافة
              </button>
            </div>
            <ul className="flex gap-2 flex-wrap">
              {features.map((feature, index) => {
                return (
                  <li
                    key={feature + index.toString()}
                    className="flex gap-2 items-center py-2.5 px-5 mr-2 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-red-700 cursor-pointer hover:border-red-200"
                  >
                    <span>{feature}</span>
                    <span
                      className="text-red-700"
                      onClick={() => removeFeature(index)}
                    >
                      X
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <label htmlFor="image" className={labelClassName}>
              صور الخدمة
            </label>
            <div>
              <ImageUpload files={files} setFile={setFile} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-11">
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
              سعر الخدمة ( $ )
            </label>
            <input
              type="number"
              className={inputClassName}
              id="price"
              placeholder="أدخل سعرًا"
              name="price"
              value={data.price}
              onChange={handleChange}
              min="1"
            />
          </div>
        </div>

        <div>
          <button
            className={`border text-lg font-semibold px-5 py-3 rounded-md ${
              loading 
                ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                : 'bg-zinc-700 text-white hover:bg-zinc-800'
            }`}
            type="button"
            onClick={editGig}
            disabled={loading}
          >
            {loading ? "جاري التحديث..." : "تحديث"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditGig;