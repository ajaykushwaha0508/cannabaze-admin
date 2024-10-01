import React, { useContext, useEffect } from 'react';
import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import axios from "axios";
import { SlSocialDropbox } from "react-icons/sl";
import Cookies from 'universal-cookie';
import { GridToolbarQuickFilter } from '@mui/x-data-grid';
import StoreEdit from './StoreEdit';
import StoreView from "./StoreView"
import StoreDelete from "./StoreDelete"
import { AiFillEye, AiOutlineEyeInvisible } from 'react-icons/ai';
import Createcontext from '../../Hooks/Context/Context';
import { useSnackbar } from 'notistack';
import Tooltip from '@mui/material/Tooltip';
import useStyles from '../../Style';
import { Link, useNavigate } from 'react-router-dom';
import { SectionCard } from '../../molecules/SectionCard/Index';
import Searchbar from '../../Components/Component/Searchbar';
function QuickSearchToolbar() {
    return (
        <Box
            sx={{
                p: 0.5,
                pb: 0,
            }}
        >
            <GridToolbarQuickFilter />
        </Box>
    );
}

export default function Store() {
    const [searchtext, setSearchtext] = React.useState('')
    const { enqueueSnackbar } = useSnackbar();
    const classes = useStyles()
    const { state, dispatch } = useContext(Createcontext)
    const cookies = new Cookies();
    const token_data = cookies.get('Token_access')
    const [totel, setTotal] = React.useState([])
    const [pageSize, setPageSize] = React.useState(10)
    const Navigate = useNavigate()
    const [renderdata, setrenderdata] = React.useState('')
    const [loader, setloader] = React.useState(true);
    // React. useEffect(() => {
    //     // Skip API call if token_data is not present
    //     if (!token_data) return;

    //     // Function to fetch stores
    //     const fetchStores = async () => {
    //         try {
    //             const response = await axios("https://api.cannabaze.com/AdminPanel/Get-Stores/?limit=10&offset=0", {
    //                 headers: {
    //                     'Authorization': `Bearer ${token_data}`
    //                 }
    //             });

    //             // Only update state if data is different
    //             if (response.data !== totel) {
    //                 console.log(response.data)
    //                 setTotal(response.data);
    //                 setrenderdata(response.data);
    //             }
    //         } catch (error) {
    //             console.error(error);
    //         } finally {
    //             setloader(false);
    //         }
    //     };

    //     fetchStores();

    // }, [token_data, state]);

    React.useEffect(() => {
        axios("https://apiv2.cannabaze.com/AdminPanel/Get-Stores/?limit=10&offset=0", {

            headers: {
                'Authorization': `Bearer ${token_data}`
            }

        }).then(response => {
            setTotal(response.data)
            setloader(false)
            // setrenderdata(response.data)
        }).catch((error)=>{
            setloader(false)
        })
    }, [token_data, state])





//    console.log(state.SearchbarData("how are yopu"))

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
            renderCell: (params) => (
                <>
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

                            {state.Roles.EditStore && <StoreEdit data={params.row}></StoreEdit>}
                            {state.Roles.DeleteStore && <StoreDelete data={params.row} ></StoreDelete>}
                            {state.Roles.ViewStore && <StoreView></StoreView>}

                        </Box>
                    }
                </>

            )
        },

    ];
    React.useEffect(() => {
        const getData = setTimeout(() => {
            if(searchtext.length !== 0){
                let ab = totel.filter((item)=>{
                    return (item?.Store_Name?.toLocaleLowerCase()?.includes(searchtext.toLocaleLowerCase()) || item?.Stores_MobileNo?.toLocaleLowerCase()?.includes(searchtext.toLocaleLowerCase()))
                })
                setrenderdata(ab)
                console.log(ab)
            }else{
                setrenderdata(totel)
            }
          
        }, 1000)
    
        return () => clearTimeout(getData)
      }, [searchtext])
    const rows = totel;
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
                    <h2>  <SlSocialDropbox color='#31B655' size={25} /> Store  <span className='total_count'>{`(${totel?.length})`}</span> </h2>
                    <span className='border rounded'>
                    <Searchbar color={"#fff"} searchtext={searchtext} setSearchtext={setSearchtext}></Searchbar>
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
                                        rows={totel}
                                        editable={false} columns={columns}
                                        pageSize={pageSize}
                                        disableColumnMenu
                                        disableColumnFilter
                                        disableColumnSelector
                                        onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
                                        rowsPerPageOptions={[5, 10, 20]}
                                        pagination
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
        {/* {
            loader && <div className="loader_container">  <span className="newloader shine"><img src='/image/icon.png' alt='cannabaze logo' title='cannabaze logo' /></span>
            </div>
        } */}
        </>
    );
}