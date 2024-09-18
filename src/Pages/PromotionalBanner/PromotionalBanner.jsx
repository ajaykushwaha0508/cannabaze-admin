import React,{ useState , useRef, useCallback } from "react"
import { IconButton } from "@mui/material"
import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import { useForm } from "react-hook-form";
import CloseIcon from '@mui/icons-material/Close';
import { MdOutlineCloudUpload } from "react-icons/md"
import useStyles from "../../Style";
import Cookies from 'universal-cookie';
import { useLocation, useNavigate  } from "react-router-dom"
import axios from "axios";
import RadioGroup from '@mui/material/RadioGroup';
import FormControl from '@mui/material/FormControl';
import { SlSocialDropbox } from "react-icons/sl";
import {SectionCard} from '../../molecules/SectionCard/Index';
import 'cropperjs/dist/cropper.css';
const PromotionalBanner = () => {
    const navigate=useNavigate()
    const location = useLocation()
    const [image, setImage] = useState(null);
    const [imageDS, setImageDS] = useState(null);
    const cropperRef = useRef(null);  
    const cropperRefDS = useRef(null);  
    const Swal = require('sweetalert2')
    const cookies = new Cookies();
    const token_data = cookies.get('Token_access')
    const [bannertpe,setbannertype]=useState("Promotional Banner")
 
   
    const { register, handleSubmit, errors,clearErrors, getValues,setValue, control } =   useForm();
    const [fromdaa ,setformdata] = useState({
        title:'',
        link :"",
        mobile_immage:[],
        destop_immage:[],
    })
    const classes = useStyles()
    const [loader, Setloader] = React.useState(false)
    const config = {
        "Content-Type": "multipart/form-data",
        headers: { Authorization: `Bearer ${token_data}` }
    };
    // function uploaddestopFile(e) {
    //     setdesktopimage(false)
    //     setformdata({...fromdaa ,destop_immage:[e.target.files[0]]});
    //     clearErrors("destop_immage") 
       
    // }
    function deletedestopFile(e) {
        setformdata({...fromdaa , destop_immage:[]});
    }
    function submitFunction(data){
    let baseurl =''
    if(bannertpe === 'Promotional Banner'){
        baseurl ='https://apiv2.cannabaze.com/AdminPanel/Add-PromotionalBanners/' 
    }else{
        baseurl ="https://apiv2.cannabaze.com/AdminPanel/Add-HomePageBanner/"
    }
    let form_data = new FormData();     
    if(fromdaa.destop_immage.length !==0 &&  fromdaa.mobile_immage.length !==0){
        Setloader(true)
        form_data.append('Banner', fromdaa?.destop_immage);
        form_data.append('Link' ,data.link);
        form_data.append('Title',data.title);
        form_data.append('mobile', fromdaa?.mobile_immage);
        axios.post( baseurl , form_data , config).then((res)=>{
            Setloader(false)
            navigate('/PromotionalBannerList')
        }).catch((error)=>{
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Something went wrong!",
                timer: 3000,
                }).then(()=>{
                Setloader(false)
                navigate('/PromotionalBannerList')
                });
            
        })
    }else{
        window.alert("Please fill all Require Feild")
    }
    }
    function deleteFile() {
        setformdata({...fromdaa , mobile_immage:[]});
    }
    const onSubmit = (data) => {
            submitFunction(data)
    };
    console.log(getValues())
    return (
        <React.Fragment>
            <SectionCard className="p-5">
                <h2 className='d-flex align-items-center pagetitle'> <SlSocialDropbox color='#31B655' size={25}/>Banner Upload</h2>
                <div className=" PromotionalMainContainer ">   
                    <form onSubmit={handleSubmit((data)=>onSubmit(data))}>        
                        <div className="feild_box">
                            <div className="col-xxl-1  col-lg-2 col-md-3 col-3">
                                <label htmlFor="title" className="label_custom">Title</label>
                            </div>
                            <TextField id="title" name="title" onChange={(e)=>{setformdata({...fromdaa , title : e.target.value})}} className={classes.textFieldFocusBorderColor} variant="outlined" fullWidth size="small"   inputRef={register({    })} />
                        </div>
                        <div className="feild_box">
                        
                        <label htmlFor="link" className="label_custom">Link*</label>
                
                        <TextField id="link" name='link' type="link" className={classes.textFieldFocusBorderColor} onChange={(e)=>{setformdata({...fromdaa , link : e.target.value})}}  variant="outlined" fullWidth size="small"   inputRef={register({
                                required: "This Field is required*.",
                            })}
                            helperText={errors?.link?.message }
                            error={Boolean(errors?.link) }/>
                        </div>
                        <div className="feild_box">
                            
                            <FormControl>
                                <RadioGroup
                                    value={bannertpe}
                                    aria-labelledby="demo-radio-buttons-group-label"
                                    defaultValue="Promotional Banner"
                                    name="radio-buttons-group"
                                    className={classes.muiPromotioCheckBox}
                                    onChange={(e)=>{setbannertype(e.target.value)}}
                                >
                                    <FormControlLabel  className={classes.promotionalCheckBoxFontSize} value="Promotional Banner" control={<Radio />} label="Promotional Banner" />
                                    <FormControlLabel  className={classes.promotionalCheckBoxFontSize} value="Offer Banner" control={<Radio />} label="Offer Banner" />
                                </RadioGroup>
                            </FormControl>
                        </div>
                            <div className="d-flex gap-5">
                            <div className="feild_box  image_input_box">
                                <label className="label_custom">Mobile Image<sup className="requiesign">*</sup></label>

                                <div className="bannerImagebox row ">
                                    <div className="col-12">
                                        <div className="form-group">
                                            <input type="file"  style={{ display: "none" }}  multiple id="mobilefile"
                                                accept="image/*"
                                                name="mobile_immage"
                                                onChange={(e)=>{setformdata({ ...fromdaa , mobile_immage:e.target.files[0]}) ; clearErrors('mobile_immage'); setValue('mobile_immage',e.target.value, { shouldTouch: true });}}
                                                {...register("mobile_immage", {
                                                    required: "Please upload Mobile Image",
                                                })}
                                            /> 
                                            <div className='product_imagebox image_logosize1 mt-2'>
                                                {
                                                    Boolean(fromdaa?.mobile_immage.length !==0) ?
                                                            <div className="Display uploadedImg">
                                                            
                                                                <img src={ URL.createObjectURL(fromdaa?.mobile_immage)} alt="" className="w-100"  />
                                                            
                                                                <span className="removeUploadedImg">
                                                                    <IconButton onClick={() => deleteFile()}>
                                                                        <CloseIcon />
                                                                    </IconButton>
                                                                </span>
                                                            </div>
                                                    :
                                                    <label htmlFor="mobilefile"   >
                                                        <div className='d-flex gap-3 align-items-center justify-content-center'>
                                                        
                                                            
                                                                    <MdOutlineCloudUpload color="#222529" ></MdOutlineCloudUpload>
                                                                
                                                        
                                                                <p className="m-0">Drop files here or click to upload</p>
                                                        
                                                        </div>
                                                    </label>
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* {mobileimage && <p className="text-danger" role="alert">This feild is required</p>} */}
                                {errors.mobile_immage && <p className="text-danger " role="alert">{errors.mobile_immage.message}</p>}
                            </div>
                            <div className="feild_box  image_input_box">
                                <label className="label_custom">Destop Image<sup className="requiesign">*</sup></label>
                                    <div className="bannerImagebox row ">
                                    <div className="col-12">
                                        <div className="form-group">
                                            <input
                                                type="file"
                                                style={{ display: "none" }}
                                                // value={fromdaa.destop_immage.length !==0 && `{URL.createObjectURL(fromdaa?.destop_immage)}`}
                                                multiple
                                                id="file"
                                                accept="image/*"
                                                name="destop_immage" 
                                                onChange={(e)=>{setformdata({ ...fromdaa , destop_immage:e.target.files[0]}) ; clearErrors('destop_immage');setValue('destop_immage',e.target.value, { shouldTouch: true })}}
                                                {...register("destop_immage", {
                                                    required: "Please upload Destop Image",
                                                })}
                                            />
                                                <div className='product_imagebox image_logosize1 mt-2'>
                                                    {
                                                            Boolean(fromdaa?.destop_immage?.length !== 0) ?
                                                            
                                                                    <div className="Display uploadedImg">
                                                                        <img src={URL.createObjectURL(fromdaa?.destop_immage)} alt="destop image" className="w-100" /> 
                                                                        <span className="removeUploadedImg">
                                                                            <IconButton onClick={() => deletedestopFile()}>
                                                                                <CloseIcon />
                                                                            </IconButton>
                                                                        </span>
                                                                    </div>
                                                            :
                                                            <label htmlFor="file"   >
                                                        <div className='d-flex gap-3 align-items-center justify-content-center'>
                                                            <MdOutlineCloudUpload color="#222529"></MdOutlineCloudUpload>
                                                            <p className="m-0">Drop files here or click to upload</p>
                                                        </div>
                                                            </label>
                                                    }
                                                </div>
                                            
                                                
                                        </div>
                                    </div>
                                    
                                </div>
                                {errors.destop_immage && <p className="text-danger " role="alert">{errors.destop_immage.message}</p>}
                            </div>
                        </div>
                        <div className="mt-3">
                                    <Box className={` ${classes.PromotionalBtn}`}>
                                        <button className="cancel_btn" onClick={()=>navigate("/PromotionalBannerList")}>Cancel</button>
                                        <button className="topbutton" type="submit">Add Banner</button>
                                    </Box>
                        </div>
                    </form>
                </div>
            </SectionCard>           
            {loader && <div className="loadercontainer">
              <div className="loader4"></div>
            </div>}
        </React.Fragment>
    )
}
export default PromotionalBanner