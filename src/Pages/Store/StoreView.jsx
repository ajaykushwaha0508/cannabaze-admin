import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Cookies from 'universal-cookie';
import Button from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import useStyles from "../../Style.jsx"
import Dialog from '@mui/material/Dialog';
import MuiPhoneNumber from 'material-ui-phone-number';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { IoLocationSharp } from "react-icons/io5"
import { AiOutlineCloudUpload } from "react-icons/ai";
import htmlToDraft from 'html-to-draftjs';
import { Editor } from "react-draft-wysiwyg";
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import { EditorState, ContentState } from 'draft-js';
import { convertToHTML } from 'draft-convert';
import Createcontext from "../../Hooks/Context/Context"
import { useSnackbar } from 'notistack';
import _ from 'lodash';
import useGoogle from 'react-google-autocomplete/lib/usePlacesAutocompleteService';
import { useForm, Controller } from "react-hook-form";
import Autocomplete from '@mui/material/Autocomplete';
import axios from "axios"
const getInitialState = (defaultValue) => {
    if (defaultValue) {
        const blocksFromHtml = htmlToDraft(defaultValue);
        const { contentBlocks, entityMap } = blocksFromHtml;
        const contentState = ContentState.createFromBlockArray(contentBlocks, entityMap);
        return EditorState.createWithContent(contentState);
    } else {
        return EditorState.createEmpty();
    }
};
export default function StoreView(){
    const cookies = new Cookies();
    const token_data = cookies.get('Token_access')
    const param = useParams()
    const [Apidata, setApidata] = React.useState([]);
const navigate = useNavigate()
    React.useEffect(() => {
       
        axios.get(`https://apiv2.cannabaze.com/AdminPanel/Get-StoresById/${param?.id}` , {
            headers: {
                'Authorization': `Bearer ${token_data}`
            }
        }).then((res)=>{
            setApidata(res.data[0])
        })
    }, [param]);
    return(
        <div>
        <div className='container-fluid '>
            <div className={'editStore_container'}>
                    <div className='row view_store_page'>
                       <h1> {`View Store `} </h1>
                       <div className='text-center mb-5'> <div className='view_store_iamge_circel'>  <img src={`https://selnew.s3.amazonaws.com/${Apidata.Store_Image}`} alt="" style={{ width: "120px", height: "110px" }} /> </div>
                       </div>   <div className='col-sm-6 lg_ip_feild'>
                            <label> Store Name: </label>
                            <h2>{Apidata.Store_Name}</h2>
                         
                        </div>
                        <div className='col-sm-6 lg_ip_feild'>

                            <label> City Name:</label>
                            <h2>{Apidata.City}</h2>
                           
                        </div>
                        <div className='col-sm-6 lg_ip_feild'>

                            <label> State Name:</label>
                            <h2>{Apidata.State}</h2>
                        </div>
                        <div className='col-sm-6 lg_ip_feild'>

                            <label> Country Name:</label>
                            <h2>{Apidata.Country}</h2>

                        </div>

                        <div className='col-sm-6 lg_ip_feild'>
                            <label> Store Type:  </label>
                            <h2>{Apidata.Store_Type}</h2>
                           
                        </div>
                        <div className='col-sm-6 lg_ip_feild'>
                            <label> LicenceNo: </label>
                            <h2>{Apidata.LicenceNo}</h2>
                          
                        </div>
                        <div className='col-sm-6 lg_ip_feild'>
                            <label>  Store Address:  </label>
                            <h2>{Apidata?.Store_Address}</h2>
                          
                        </div>
                        <div className='col-sm-6 lg_ip_feild'>

                            <label > Store Website:  </label>
                            <h2>{Apidata.Stores_Website}</h2>

                        </div>
                        <div className='col-sm-6 lg_ip_feild'>
                            <label>Store MobileNo: </label>
                          <h2>{Apidata?.Stores_MobileNo}</h2>

                        </div>
                        <div className='col-sm-6 lg_ip_feild'>

                            <label>  Status: </label>
                            <h2>{Apidata.Status}</h2>
                        
                        </div>
                       
                        <div className='col-12 lg_ip_feild'>

                            <label  >  Store Description: </label>
                            <div className='text_editor'>
                            <div dangerouslySetInnerHTML={{__html: Apidata?.Stores_Description}}></div>

                              
                                </div>

                        </div>
                        <div className='col-sm-6 col-12 lg_ip_feild'>

<label> Licence Expiration:</label>
<h2>{Apidata?.Expiration || "No Date Available "}</h2>

</div>
<div className='col-sm-6 col-12 lg_ip_feild'>

<label> Licence Type:</label>
<h2>{Apidata?.License_Type}</h2>

</div>
                        <div className='col-12 lg_ip_feild'>

                                    <label> Licence Image:</label>
                                    <div className=''>
                                    
                                                <>
                                                    <img src={`https://selnew.s3.amazonaws.com/${Apidata.Licence_Doc}`} alt="No Image" style={{ width: "120px", height: "110px" }} />
                                                    
                                                </>
                                        
                                    </div>

                         </div>
                       
                       
                                                    <div className='col-12 center top' >
                        <button className='topbutton'  type='button' onClick={()=>{navigate(`/editstore/${Apidata.id}`)}} >
                                Edit Store
                            </button>
                        </div>


                    </div>
            </div>
        </div>
    </div>
    )
}