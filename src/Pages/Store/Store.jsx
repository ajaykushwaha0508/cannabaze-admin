import React, { useContext, useEffect } from 'react';
import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import { FaEdit } from "react-icons/fa";
import axios from "axios";
import { SlSocialDropbox } from "react-icons/sl";
import { MdPreview } from 'react-icons/md';
import Cookies from 'universal-cookie';
import { RiDeleteBin6Line } from "react-icons/ri";
import { GridToolbarQuickFilter } from '@mui/x-data-grid';
import { AiFillEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import Createcontext from '../../Hooks/Context/Context';
import { useSnackbar } from 'notistack';
import Tooltip from '@mui/material/Tooltip';
import useStyles from '../../Style';
import { Link, useNavigate } from 'react-router-dom';
import { SectionCard } from '../../molecules/SectionCard/Index';
import Searchbar from '../../Components/Component/Searchbar';
import Swal from 'sweetalert2'

export default function Store() {
    const [searchtext, setSearchtext] = React.useState('')
    const { enqueueSnackbar } = useSnackbar();
    const classes = useStyles()
    const { state, dispatch } = useContext(Createcontext)
    const cookies = new Cookies();
    const token_data = cookies.get('Token_access')
    const [totel, setTotal] = React.useState([])
    const [pageNo, setPageNo] = React.useState(0)
    const [totaldata, settotaldata] = React.useState(0)
    const Navigate = useNavigate()
    const [renderdata, setrenderdata] = React.useState('')
    const [loader, setloader] = React.useState(true);
    React.useEffect(() => {
        setloader(true)
        if((pageNo===0 && totel.length===0) || ((pageNo*30+30)===totel.length)){
            axios(`https://apiv2.cannabaze.com/AdminPanel/Get-Stores/?limit=${totel.length === 0 ? 60 : 30}&offset=${totel.length ===0 ? 0 :pageNo*30}`, {
                headers: {
                    'Authorization': `Bearer ${token_data}`
                }
            }).then(response => {
                setTotal([  ...totel ,  ...response.data.stores])
                settotaldata(response.data.count)
                setloader(false)
            }).catch((error)=>{
                setloader(false)
            })
        }else{
          setloader(false)
        }
    }, [token_data, state,pageNo ])
    React.useEffect(() => {
        if(Boolean(searchtext.length !==0 )){
              const getData = setTimeout(() => {
                axios.post(`https://api.cannabaze.com/AdminPanel/Get-StoresSearch/`, {
                  "search": searchtext
              },{
                  headers: {
                      'Authorization': `Bearer ${token_data}`
                  }
              }).then((response) => {
                  setrenderdata(response.data);
              });
              }, 800)
             return () => clearTimeout(getData)

        }else{
            setrenderdata([]);
        }
    }, [searchtext])

    const handleClickOpen = (id) => { 
        Swal.fire({
                   title: "Are you sure?",
                   text: "You won't be able to get back this Store!",
                   icon: "warning",
                   showCancelButton: true,
                   confirmButtonColor: "#31B655",
                   cancelButtonColor: "#d33",
                   confirmButtonText: "Yes, delete it!"
               }).then((result) => {
                   if (result.isConfirmed) {  
                       axios.delete(`https://apiv2.cannabaze.com/AdminPanel/delete-Stores/${id}` ,{
   
                         headers: {
                             'Authorization': `Bearer ${token_data}`
                         }
                     }).then((res)=>{


                     }).catch((error)=>{
                         Swal.fire({
                             icon: "error",
                             title: "Oops...",
                             text: "Something went wrong!",
                             footer: '<a href="#">Why do I have this issue?</a>'
                         }).then(()=>{
                             
                         });;
                     })
                   
                   }
               });
     };
    const hoursData = [
        { day: "Monday", Open: [{ id: 1, Time1: "24 Hours", Time2: "00:00" }], close: false },
        { day: "Tuesday", Open: [{ id: 1, Time1: "24 Hours", Time2: "00:00" }], close: false },
        { day: "Wednesday", Open: [{ id: 1, Time1: "24 Hours", Time2: "00:00" }], close: false },
        { day: "Thursday", Open: [{ id: 1, Time1: "24 Hours", Time2: "00:00" }], close: false },
        { day: "Friday", Open: [{ id: 1, Time1: "24 Hours", Time2: "00:00" }], close: false },
        { day: "Saturday", Open: [{ id: 1, Time1: "24 Hours", Time2: "00:00" }], close: false },
        { day: "Sunday", Open: [{ id: 1, Time1: "24 Hours", Time2: "00:00" }], close: false }
    ];
    const Submit = (params) => {
        if (state.Roles.EditStore) {
            const formdata = new FormData();
            formdata.append('Store_Name', params.row.Store_Name);
            formdata.append('Store_Type', params.row.Store_Type);
            formdata.append('LicenceNo', params.row.LicenceNo);
            formdata.append('Store_Address', params.row.Store_Address);
            formdata.append('Stores_Website', params.row.Stores_Website);
            formdata.append('Stores_MobileNo', params.row.Stores_MobileNo);
            formdata.append('Status', params.row.Status === "Active" ? "Hide" : "Active");
            formdata.append('city_id', params.row.city_id)
            formdata.append('Hours', JSON.stringify(hoursData));



            const cookies = new Cookies();
            const token_data = cookies.get('Token_access')

            const config = {
                headers: { Authorization: `Bearer ${token_data}` }
            };


            axios.post(
                `https://apiv2.cannabaze.com/AdminPanel/update-Stores/${params.row.id}`,
                formdata,
                config
            ).then(() => {
                dispatch({ type: 'api', api: true })
                enqueueSnackbar('Edit Store Status  success !', { variant: 'success' });
            })
        }
    };
    const columns = [
        { field: 'Store_Name', headerName: 'Name', editable: false, minWidth: 60, flex: 1, sortable: false, headerClassName: 'super-app-theme--header' },
        { field: 'Store_Type', headerName: 'Store Type', editable: false, minWidth: 60, flex: 1, sortable: false, headerClassName: 'super-app-theme--header' },
        { field: 'Stores_MobileNo', headerName: 'MobileNo', editable: false, minWidth: 60, flex: 1, sortable: false, headerClassName: 'super-app-theme--header' },
        {
            field: 'Status', headerName: 'Status', editable: false, minWidth: 60, flex: 1, sortable: false, headerClassName: 'super-app-theme--header',

            renderCell: (params) => {

                if (params.formattedValue === "Active") {
                    return (
                        <Tooltip title="Active" enterDelay={300} leaveDelay={200} arrow placement="right-start">

                            <p
                                style={{ color: "#31B665 ", fontSize: 25, cursor: "pointer" }}
                                variant="contained"
                                color="primary"
                                onClick={() => Submit(params)}
                            ><AiFillEye /> </p>
                        </Tooltip>

                    )
                }
                return (
                    <Tooltip title="Hide" enterDelay={300} leaveDelay={200} arrow placement="right-start">

                        <p
                            style={{ color: "red ", fontSize: 25, cursor: "pointer" }}
                            variant="contained"
                            color="primary"
                            onClick={() => Submit(params)}
                        ><AiOutlineEyeInvisible /></p>
                    </Tooltip>

                )
            }
        },
        {
            field: 'Edit', headerName: 'Edit', editable: false, minWidth: 80, maxWidth: '100px', flex: 1, sortable: false, headerClassName: 'super-app-theme--header',
            renderCell: (params) => {
              
                return <>
                    {(state.Roles.EditStore || state.Roles.DeleteStore || state.Roles.ViewStore) &&
                        <Box sx={{
                            "&.MuiBox-root": {
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: '10px'
                            },
                            '& .MuiOutlinedInput-root': {
                                '&.Mui-focused fieldset': {
                                    borderWidth: "1px",
                                    borderColor: 'black',
                                },
                            },
                            '& . MuiDataGrid-root .MuiDataGrid-cell:focus': {
                                outline: "#e0e0e0"
                            }
                        }} >
                            {state.Roles.EditStore &&  <Link to={`/editstore/${params.row.id}`}>   <Tooltip title="Edit"> <FaEdit size={22} color='#31B655' /></Tooltip></Link>}
                            {state.Roles.DeleteStore &&  <span color='success' onClick={()=>{handleClickOpen(params.row.id)}}>
                            <Tooltip title="Delete"> <RiDeleteBin6Line size={22} color='#31B655'/></Tooltip>
                            </span>}
                                {   state.Roles.ViewStore &&  <span>
                                    <Link to={`/storeview/${params.row.id}`}> <Tooltip title="View"> <MdPreview size={22} color='#31B655'/></Tooltip></Link>
                                    </span>
                                }
                        </Box>
                    }
                </>

            }
        },

    ];
    const row=totel
    const CustomFontTheme = createTheme({
        typography: {
            fontSize: 25,
            colors: "#31B665"
        },
        components: {
            MuiContainer: {
                styleOverrides: {
                    root: {

                        fontSize: 24
                    }
                }
            }
        }
    });
    useEffect(() => {
      
        window.scroll({
            top: 0,
            left: 0,
            behavior: "smooth",
        });
    }, [])

    return (
        <>
        <SectionCard>
            <div className='row'>
                <div className='col-12  mb-3 d-flex justify-content-between'>
                    <h2>  <SlSocialDropbox color='#31B655' size={25} /> Store  <span className='total_count'>{`(${totaldata})`}</span> </h2>
                    <span className=' searchbarcontainer border rounded'>
                      <Searchbar color={"#fff"} searchtext={searchtext} setSearchtext={setSearchtext}></Searchbar>
                        {  renderdata.length !== 0 &&  <div className='searchList'>
                        <ul>
                            {
                               
                                renderdata?.map((items)=>{
                                    return  <li>
                                                <div className='searchbarlist'>
                                                    <div className='Listimage'>
                                                       {/* <img src={ite} alt='image'/> */}
                                                    </div>
                                                    <div className='listtext'>
                                                        <h4 className='d-flex justify-content-between align-items-center'> <Link to={`/storeview/${items?.id}`}>{items.Store_Name}</Link></h4>
                                                        <p>{items.Store_Type}</p>
                                                        <p>{items.Stores_MobileNo}</p>
                                                    </div>
                                                </div>
                                            </li>
                                    })
                            }
                        </ul>
                        </div>}
                    </span>
                    {state.Roles.AddStore && <button className='topbutton' onClick={() => { Navigate("/addstore") }}>Store Add</button>}
                </div>
                <Box className={classes.DataTableBoxStyle} >
                    <div className='col-12' >
                        <Box>
                            <ThemeProvider theme={CustomFontTheme}>
                                <div style={{ width: '100%', }}>
                                    <DataGrid autoHeight
                                        loading={loader}
                                        rows={row}
                                        editable={false} columns={columns}
                                        pageSize={30}
                                        disableColumnMenu
                                        disableColumnFilter
                                        disableColumnSelector
                                        // onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
                                        onPageChange={(newPage) => setPageNo(newPage)}
                                        rowsPerPageOptions={[30]}
                                        // pagination
                                        rowCount={totaldata}
                                        className={classes.DataTableStyle}
                                        disableSelectionOnClick
                                    // slots={{ toolbar: QuickSearchToolbar }}
                                    />
                                </div>
                            </ThemeProvider>
                        </Box>
                    </div>

                </Box>
            </div>
           
        </SectionCard>
        {
            loader && <div className="loader_container">  <span className="newloader shine"><img src='/image/icon.png' alt='cannabaze logo' title='cannabaze logo' /></span>
            </div>
        }
        </>
    );
}