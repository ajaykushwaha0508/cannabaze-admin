import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import Cookies from 'universal-cookie';
import "react-draft-wysiwyg/dist/react-draft-wysiwyg.css";
import _ from 'lodash';
import axios from "axios"
export default function StoreView(){
    const cookies = new Cookies();
    const token_data = cookies.get('Token_access')
    const param = useParams()
    const [Apidata, setApidata] = React.useState([]);
    const navigate = useNavigate()
    let date = new Date(Apidata.Expiration);
    const TodayDate =date.getDate()  + "-" + String((date.getMonth() + 1)).padStart(2, '0') + "-" +date.getFullYear() ;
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
                        <h1 className='my-4' > {` Licence Information `} </h1>
                            <div className='col-sm-6 lg_ip_feild'>
                                <label> LicenceNo: </label>
                                <h2>{Apidata.LicenceNo}</h2>
                            
                            </div>
                        
                            <div className='col-sm-6 col-12 lg_ip_feild'>

                            <label> Licence Type:</label>
                            <h2>{Apidata?.License_Type}</h2>

                            </div>
                        <div className='col-sm-6 col-12 lg_ip_feild'>

                                    <label> Licence Image:</label>
                                    <div className=''>
                                    
                                                <>
                                                    <img src={`https://selnew.s3.amazonaws.com/${Apidata.Licence_Doc}`} alt="No Image" style={{ width: "220px", height: "auto" }} />
                                                    
                                                </>
                                        
                                    </div>

                        </div>
                        <div className='col-sm-6 col-12 lg_ip_feild'>

                            <label> Licence Expiration:</label>
                            <h2>{TodayDate|| "No Date Available "}</h2>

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