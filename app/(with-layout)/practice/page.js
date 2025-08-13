"use client";
import { useForm } from "react-hook-form";
import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { TbPlus } from "react-icons/tb";
const data = [
  {
    page: "home",
    section: [
      {
        banner: {
          single: { name: "dasdas", desc: "dasdas" },
          group: [
            { title: "dasdas", sub_title: "dasdas" },
            { title: "ddasd", sub_title: "dsadas" },
            { title: "dasd", sub_title: "dasdasd" },
          ],
        },
      },
      {
        card: {
          single: { title: "dasdas", desc: "dasdas" },
          group: [
            { title: "dasdas", sub_title: "dasdas" },
            { title: "ddasd", sub_title: "dsadas" },
            { title: "dasd", sub_title: "dasdasd" },
          ],
        },
      },
      {
        contact_form: {
          single: {
            title: "Contact Form",
            desc: "It is Dynamic contact Form",
          },
          form: {
            "input-field": [
              { name: "full-name", type: "text", require: true },
              { name: "last-name", type: "text", require: true },
              { name: "personal-email", type: "email", require: true },
              { name: "brother-email", type: "email", require: true },
              { name: "image", type: "file", require: true },
              { name: "description", type: "textarea", require: true },
              { name: "captcha", type: "captcha", require: true },
            ],
          },
          button: "Contact",
          route: "http://demo.com",
        },
      },
    ],
  },
  {
    page: "contact",
    section: [
      {
        banner: {
          single: { name: "dasdas", desc: "dasdas" },
          group: [
            { title: "dasdas", sub_title: "dasdas" },
            { title: "ddasd", sub_title: "dsadas" },
            { title: "dasd", sub_title: "dasdasd" },
          ],
        },
      },
      {
        card: {
          single: { title: "dasdas", desc: "dasdas" },
          group: [
            { title: "dasdas", sub_title: "dasdas" },
            { title: "ddasd", sub_title: "dsadas" },
            { title: "dasd", sub_title: "dasdasd" },
          ],
        },
      },
    ],
  },
];


const Page = () => {

  const contactFormData = data
    .find((page) => page.page === "home")
    ?.section.find((section) => section.contact_form)?.contact_form;


// Check if captcha field exists
const hasCaptcha = contactFormData?.form["input-field"].some(
  (field) => field.type === "captcha"
);

    
  const defaultValues = contactFormData
    ? Object.fromEntries(
        contactFormData.form["input-field"]
          .filter((field) => field.type !== "file" && field.type !== "captcha")
          .map((field) => [field.name, ""])
      )
    : {};

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    reset,
    resetField,
    formState: { errors },
  } = useForm({ defaultValues });

  // Refs and state
  const fileInputRef = useRef(null);
  const recaptchaRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(!hasCaptcha); 

  // Handle file selection
  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles(files);
  };





  

  const onReCAPTCHAChange = (value) => {
    setIsCaptchaVerified(!!value); 

  };



  const [selectedPhotos, setSelectedPhotos] = useState([]);
  const [photos, setPhotos] = useState([]);
  //!  handle selected and unselected photo/photos
  const handleSelectedPhotos = (id) => {
    //* check the selected photo is already selected or not
    const isPhotoExist = selectedPhotos?.find((photo) => photo == id);
    console.log(isPhotoExist);
    if (!isPhotoExist) {
      //* set selected photos
      setSelectedPhotos((prev) => [...prev, id]);
    } else {
      //* check & set the unselected photos
      const remainingPhotos = selectedPhotos?.filter((photo) => photo != id);
      setSelectedPhotos(remainingPhotos);
    }
  };

  //!  handle delete selected photo/photos
  const handleDeletedPhotos = () => {
    //  * filtering for selected photo/photos to delete
    const remainingPhotos = photos?.filter(
      (photo) => !selectedPhotos.includes(photo?.id)
    );
    //  * set the remaining photos
    setPhotos(remainingPhotos);
    //  * set the selected photos empty
    setSelectedPhotos([]);
  };

  //! added multiple photos
  const handleAddPhoto = (e) => {
    e.preventDefault();
    const addPhotos = e.target.files;

    const newPhotos = Array.from(addPhotos).map((file, index) => {
      const id = index + 1;
      //* create a photo path
      const photo = URL.createObjectURL(file);
      return { id, image: photo, file };
    });

    //* Update the state with the new photos
    setPhotos((prevPhotos) => [...prevPhotos, ...newPhotos]);
  };







  // Handle form submission
  const onSubmit = async (formData) => {
    // if (!isCaptchaVerified) {
    //   alert("Please complete the reCAPTCHA.");
    //   return;
    // }
    // Check captcha verification only if captcha field exists
    if (hasCaptcha && !isCaptchaVerified) {
      alert("Please complete the reCAPTCHA.");
      return;
    }
    
    // const Photos = await Promise.all(
    //   photos.map(async (photo) => await imageUploader(photo?.file))
    // );

    const Photos = await Promise.all(
      photos.map(async (photo) => console.log(photo?.file))
    );

    console.log("Form submitted with data:", formData);










    // try {
    //   const response = await fetch(contactFormData.route, {
    //     method: "POST",
    //     body: submitData,
    //   });
    //   if (response.ok) {
    //     console.log("Form submission successful");
    //     reset(defaultValues);
    //     contactFormData.form["input-field"].forEach((field) => {
    //       resetField(field.name);
    //     });
    //     if (fileInputRef.current) {
    //       fileInputRef.current.value = "";
    //     }
    //     if (recaptchaRef.current) {
    //       recaptchaRef.current.reset();
    //     }
    //     setSelectedFiles([]);
    //     setIsCaptchaVerified(false);
    //     alert("Form submitted successfully! Fields have been reset.");
    //   } else {
    //     console.error("Form submission failed");
    //     alert("Failed to submit form.");
    //   }
    // } catch (error) {
    //   console.error("Submission error:", error);
    //   alert("An error occurred while submitting the form.");
    // }
  };

  // Handle validation errors
  // const handleInvalid = () => {
  //   console.log("Form submission failed due to validation errors:", errors);
  //   const errorMessage = isCaptchaVerified
  //     ? "Please fill all required fields correctly and select at least one image."
  //     : "Please fill all required fields, select at least one image, and complete the reCAPTCHA.";
  //   alert(errorMessage);
  // };

  if (!contactFormData) {
    return (
      <div className="text-center text-red-500">
        Contact form data not found.
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto my-16 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        {contactFormData.single.title}
      </h1>
      <p className="text-gray-600 mb-6">{contactFormData.single.desc}</p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        {contactFormData.form["input-field"].map((field, index) => (
          <div key={index} className="flex flex-col">
            <label
              htmlFor={field.name}
              className="text-sm font-medium text-gray-700 mb-1 capitalize"
            >
              {field.name.replace("-", " ")}
            </label>
            {field.type === "file" ? (
               <div className="card" style={{ height: "100%" }}>
               <div style={{ padding: "10px" }}>
                 <div>
                   <div
                     style={{
                       display: "flex",
                       justifyContent: "space-between",
                       alignItems: "center",
                       marginLeft: "1rem",
                       marginRight: "1rem",
                       marginTop: "1rem",
                       marginBottom: "1rem",
                       "@media (min-width: 768px)": {
                         marginLeft: "2.5rem",
                         marginRight: "2.5rem",
                       },
                     }}
                   >
                     <div
                       style={{
                         display: "flex",
                         alignItems: "center",
                         gap: "10px",
                       }}
                     >
                       <div>
                         {selectedPhotos?.length > 0 && (
                           <input
                             type="checkbox"
                             checked={selectedPhotos?.length ? true : false}
                             style={{
                               width: "14px",
                               height: " 14px",
                               marginTop: "5px",
                             }}
                             onClick={() => setSelectedPhotos([])}
                           />
                         )}
                       </div>
                       <div
                         style={{
                           fontWeight: "bold",
                           fontSize: "0.875rem",
                         }}
                       >
                         {/* toggle the Gallery / File / Files */}
                         {selectedPhotos?.length > 0 && selectedPhotos?.length}{" "}
                         {selectedPhotos?.length === 0
                           ? "Add Photos"
                           : selectedPhotos?.length === 1
                           ? "File Selected"
                           : "Files Selected"}{" "}
                       </div>
                     </div>
                     <div
                       onClick={handleDeletedPhotos}
                       style={{
                         cursor: "pointer",
                         display: "inline-block",
                         fontWeight: "600",
                         fontSize: "0.875rem",
                         color: "#ff0000",
                         "@media (min-width: 768px)": {
                           fontSize: "1.25rem",
                         },
                       }}
                     >
                       {/* toggle the file / files when at least one photo selected*/}
                       {selectedPhotos?.length === 0
                         ? ""
                         : selectedPhotos?.length === 1
                         ? "Delete file"
                         : "Delete files"}{" "}
                     </div>
                   </div>
                   <hr />
         
                   {/* grid layout for gallery */}
                   <div
                     style={{
                       display: "flex",
                       flexWrap: "wrap",
                       gap: "10px",
                       padding: "10px",
                       width: "100%",
                     }}
                   >
                     {photos?.map((photo, index) => (
                       <div
                         key={index}
                         style={{
                           display: "flex",
                           flex: "0 0 100px",
         
                           flexDirection: "column",
                           ":hover": "row",
                           border: "2px solid #c9cbcf",
                           borderRadius: "8px",
                           overflow: "hidden",
                           width: "100px",
                           height: "100px",
                         }}
                       >
                         <label
                           htmlFor={photo?.id}
                           style={{
                             position: "relative",
                           }}
                         >
                           <div
                             style={{ width: "100px", height: "100px" }}
                             className={`${
                               selectedPhotos?.includes(photo?.id)
                                 ? "opacity-7"
                                 : "hover-bg-secondary"
                             }`}
                           >
                             <div
                               style={{
                                 width: "100px",
                                 height: "100px",
                                 aspectRatio: "1/1",
                                 backgroundSize: "100% 100%",
                                 backgroundImage: `url("${photo?.image}")`,
                                 backgroundRepeat: "no-repeat",
                               }}
                             ></div>
                           </div>
                           <input
                             type="checkbox"
                             name="gender"
                             id={photo?.id}
                             checked={selectedPhotos?.includes(photo?.id)}
                             style={{
                               position: "absolute",
                               top: "10px",
                               left: "10px",
                             }}
                             onChange={() => handleSelectedPhotos(photo?.id)}
                           />
                         </label>
                       </div>
                     ))}
                     {/* add image button */}
                     <div
                       style={{
                         display: "flex",
                         justifyContent: "center",
                         alignItems: "center",
                         marginBottom: "10px",
                         cursor: "pointer",
                         transition: "all 0.3s ease",
                         borderRadius: "8px",
                         borderWidth: "2px",
                         borderStyle: "dashed",
                         backgroundColor: "#f9f9f9",
                         borderColor: "#c9cbcf",
                         width: "100px",
                         height: "100px",
                       }}
                     >
                       <label
                         style={{
                           display: "flex",
                           flexDirection: "column",
                           alignItems: "center",
                           justifyContent: "center",
                           gap: "5px",
                           width: "100px",
                           height: "100px",
                         }}
                       >
                         <TbPlus size={36} />
                         <input
                           type="file"
                           accept="image/*"
                           multiple
                           style={{
                             position: "absolute",
                             top: "0",
                             left: "0",
                             height: "100px",
                             width: " 100px",
                             opacity: "0",
                             cursor: "pointer",
                           }}
                           onChange={handleAddPhoto}
                         />
                       </label>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
            ) : field.type === "textarea" ? (
              <textarea
                id={field.name}
                {...register(field.name, {
                  required: field.require
                    ? `${field.name.replace("-", " ")} is required`
                    : false,
                })}
                className={`p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-y ${
                  errors[field.name] ? "border-red-500" : "border-gray-300"
                }`}
              />
            ) : field.type === "captcha" ? (
              <div>
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey="6LdgefwqAAAAAAaEbJqUvTjaZ52qkQeRAAhuaZ9T"
                  onChange={onReCAPTCHAChange}
                  className="mt-2"
                />
                {!isCaptchaVerified && errors[field.name] && (
                  <span className="text-red-500 text-sm mt-1">
                    Please complete the reCAPTCHA
                  </span>
                )}
              </div>
            ) : (
              <input
                id={field.name}
                type={field.type}
                {...register(field.name, {
                  required: field.require
                    ? `${field.name.replace("-", " ")} is required`
                    : false,
                  pattern:
                    field.type === "email"
                      ? {
                          value:
                            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                          message: "Invalid email address",
                        }
                      : undefined,
                })}
                className={`p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors[field.name] ? "border-red-500" : "border-gray-300"
                }`}
              />
            )}
            {errors[field.name] && field.type !== "captcha" && (
              <span className="text-red-500 text-sm mt-1">
                {errors[field.name].message}
              </span>
            )}
          </div>
        ))}
        <button
          type="submit"
          className={`w-full py-2 px-4 rounded-md bg-primary text-white transition-colors 
     
              
          `}
          // disabled={!isCaptchaVerified}
        >
          {contactFormData.button}
        </button>
      </form>
    </div>
  );
};

export default Page;
