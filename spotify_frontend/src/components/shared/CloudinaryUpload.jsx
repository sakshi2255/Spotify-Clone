import {openUploadWidget} from "../../utils/CloudinaryService";
// import {cloudinary_upload_preset} from "../../config";

const CloudinaryUpload = ({setUrl, setName}) => {
    const uploadImageWidget = () => {
        let myUploadWidget = openUploadWidget(
            {
                cloudName: "dcfiuwen6",
                uploadPreset: "uploadsong",
                sources: ["local"],
            },
            function (error, result) {
                if (!error && result.event === "success") {
                    setUrl(result.info.secure_url);
                    setName(result.info.original_filename);
                    // console.log(result.info);
                } else {
                    if (error) {
                        console.log(error);
                    }
                }
            }
        );
        myUploadWidget.open();
    };

    return (
        <button
            className="bg-green-500 text-black  rounded-full p-3 font-bold"
            onClick={uploadImageWidget}
        >
            Upload Song
        </button>
    );
};

export default CloudinaryUpload;