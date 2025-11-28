import React, { useState } from 'react'
import logo from "../assets/spotify_logo_white.svg"
import IconText from '../components/shared/IconText'
import TextHover from '../components/shared/TextHover'
import { useNavigate } from "react-router-dom";
import TextInput from '../components/TextInput';
import CloudinaryUpload from '../components/shared/CloudinaryUpload';
import { makeAuthenticatedPOSTRequest } from '../utils/serverHelper';
const UploadSongs = () => {
     const navigate = useNavigate();

    const [name, setName] = useState("");
    const [thumbnail, setThumbnail] = useState("");
    const [playlistUrl, setPlaylistUrl] = useState("");
    const [uploadedSongFileName, setUploadedSongFileName] = useState("");

    const submitSong=async()=>{
        const data = {name,thumbnail,track:playlistUrl};
        const response = await makeAuthenticatedPOSTRequest("/song/create",data);
        if(response.err){
            alert("Song not Created");
            return;
        }
        alert("Successfullu created");
        navigate("/home")
        // console.log(response);
    }
    // console.log(window);
    // console.log(window.cloudinary);
    return (
        <div className='h-full w-full flex'>
            <div className='h-full w-1/5 bg-black flex flex-col justify-between pb-10'>
                <div>
                    <div className="logo p-5" >
                        <img src={logo} alt="" width={130} />
                    </div>
                    <div className='py-5'>

                        <IconText
                            iconName={"material-symbols:home"}
                            displayText={"Home"}

                        />
                        <IconText
                            iconName={"material-symbols:search-rounded"}
                            displayText={"Search"}
                        />
                        <IconText
                            iconName={"icomoon-free:books"}
                            displayText={"Library"}
                        />
                        <IconText
                            iconName={"ic:round-library-music"}
                            displayText={"My Music"}
                        />
                    </div>
                    <div className='pt-6'>
                        <IconText
                            iconName={"ic:round-add-box"}
                            displayText={"Create Playlist"}
                        />

                        <IconText
                            iconName={"bxs:heart-square"}
                            displayText={"Liked Songs"}
                        />
                    </div>
                </div>
                <div className="px-5 pt-6">
                    <div className="border border-gray-400 text-white w-2/5 flex items-center justify-center px-2 py-1 rounded-full hover:border-white cursor-pointer">
                        <IconText
                            iconName="lsicon:earth-outline"
                            displayText="English"
                            active={true}
                            compact={true}
                        />
                    </div>
                </div>
            </div>
            <div className='h-full w-4/5 bg-app-black overflow-auto'>
                <div className="navbar w-full h-14 bg-black/90  flex items-center justify-end">
                    <div className="w-1/2 flex h-full">
                        <div className="w-2/3 flex justify-around items-center">
                            <TextHover displayText={"Premium"} />
                            <TextHover displayText={"Support"} />
                            <TextHover displayText={"Download"} />
                            <div className="h-1/2 border-r border-white"></div>
                        </div>
                        <div className="w-1/3 flex justify-around h-full items-center">
                            <TextHover displayText={"Upload Song"} />
                            <div className="bg-white w-10 h-10 flex items-center justify-center rounded-full font-semibold cursor-pointer">
                                US
                            </div>
                        </div>
                    </div>
                </div>
                <div className="content p-8 pt-0 overflow-auto">
                    <div className="text-2xl font-semibold text-white mb-5 mt-8">
                        Upload your music
                    </div>
                    <div className='w-2/3 flex space-x-3'>
                        <div className="w-1/2">
                            <TextInput label="Name" placeholder="Name" labelClassName={"text-white"} value={name} setValue={setName}></TextInput>
                        </div>
                        <div className="w-1/2">
                            <TextInput label="Thumbnail" placeholder="thumbnail" labelClassName={"text-white"} value={thumbnail} setValue={setThumbnail} ></TextInput>
                        </div>
                    </div>
                    
                    
                    <div className="py-5">
                        {uploadedSongFileName ? (
                            <div className="bg-white rounded-full p-3 w-1/3">
                                {uploadedSongFileName.substring(0, 35)}...
                            </div>
                        ) : (
                            <CloudinaryUpload
                                setUrl={setPlaylistUrl}
                                setName={setUploadedSongFileName}
                            />
                        )}
                    </div>
                    <div
                        className="bg-white w-40 flex items-center justify-center p-4 rounded-full cursor-pointer font-semibold"
                        onClick={submitSong}
                    >
                        Submit Song
                    </div>
                    </div> 
                </div>

            </div>

       
    );
};


const PlaylistView = ({ titleText, cardsData }) => {
    return (
        <div className="text-white mt-8">
            <div className="text-2xl font-semibold mb-5">{titleText}</div>
            <div className="w-full flex justify-between space-x-4">
                {/* {
                    // cardsData will be an array
                    cardsData.map((item) => {
                        return (
                            <Card
                                title={item.title}
                                description={item.description}
                                imgUrl={item.imgUrl}
                            />
                        );
                    })
                } */}
            </div>
        </div>
    );
};

const Card = ({ title, description, imgUrl }) => {
    return (
        <div className="bg-black bg-opacity-40 w-1/5 p-4 rounded-lg">
            <div className="pb-4 pt-2">
                <img className="w-full rounded-md" src={imgUrl} alt="label" />
            </div>
            <div className="text-white font-semibold py-3">{title}</div>
            <div className="text-gray-500 text-sm">{description}</div>
        </div>
    );
};

export default UploadSongs;