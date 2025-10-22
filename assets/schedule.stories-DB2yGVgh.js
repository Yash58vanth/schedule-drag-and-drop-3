import{j as t}from"./index-D7BLJ8bQ.js";import{P as pe,S as we,D as fe,W as ge,a as ve,M as ke,l as ye}from"./month-view-osIopmZM.js";import{c as De}from"./dataSource-Dt72Rz-b.js";import{c as be,w as Ce,n as We,a as He,b as Te,d as xe,f as Ve,e as Se,g as Me}from"./timeZoneNames-Bc31nqkr.js";/* empty css               */import"./index-BCtMShv3.js";import"./index-D-fs5e6L.js";const g=""+new URL("get-together-DTvvIrYs.svg",import.meta.url).href,je=""+new URL("newyear-CMQkY5Zl.svg",import.meta.url).href,Ne="data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='100px'%20height='100px'%20viewBox='0%200%20100%20100'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3c!--%20Generator:%20Sketch%2048.2%20(47327)%20-%20http://www.bohemiancoding.com/sketch%20--%3e%3ctitle%3eThanksgiving@2x%3c/title%3e%3cdesc%3eCreated%20with%20Sketch.%3c/desc%3e%3cdefs%3e%3c/defs%3e%3cg%20id='Day_icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Thanksgiving'%3e%3cg%20id='Group-2'%20transform='translate(22.000000,%200.000000)'%3e%3cpath%20d='M11.8277953,37.5004303%20C11.7860247,37.0156481%2011.7647059,36.5250196%2011.7647059,36.0294118%20C11.7647059,26.689302%2019.3363608,19.1176471%2028.6764706,19.1176471%20C38.0165803,19.1176471%2045.5882353,26.689302%2045.5882353,36.0294118%20C45.5882353,36.7151935%2045.5474166,37.3914415%2045.4680764,38.0558588%20C45.6813966,40.4033261%2046.0127619,42.4682195%2046.4621721,44.250539%20C47.1612552,47.0230373%2048.6049011,50.9318212%2050.7931099,55.9768908%20C53.9992876,60.5244196%2055.8823529,66.0717148%2055.8823529,72.0588235%20C55.8823529,87.4903092%2043.3726621,100%2027.9411765,100%20C12.5096908,100%200,87.4903092%200,72.0588235%20C0,65.5231548%202.2439396,59.5115862%206.00341836,54.7525182%20C8.30101302,49.9323604%209.78758899,46.4317006%2010.4631463,44.250539%20C10.9870838,42.5589096%2011.4419669,40.3088734%2011.8277953,37.5004303%20Z'%20id='Combined-Shape'%20fill='%23CDE763'%3e%3c/path%3e%3cpath%20d='M29.4105652,27.0981145%20C29.3774534,27.9096228%2028.6927537,28.5406378%2027.8812455,28.507526%20C27.0697373,28.4744143%2026.4387222,27.7897145%2026.471834,26.9782063%20C27.1731388,9.79050428%2030.0529315,0.77437198%2035.9180886,0.0124185041%20C36.723504,-0.0922145047%2037.4612439,0.475881835%2037.565877,1.28129719%20C37.67051,2.08671255%2037.1024136,2.82445252%2036.2969983,2.92908553%20C32.6140441,3.40754496%2030.0496076,11.4363516%2029.4105652,27.0981145%20Z'%20id='Path-6'%20fill='%237C4343'%20fill-rule='nonzero'%3e%3c/path%3e%3cpath%20d='M25.8302583,16.3723788%20C20.8574045,17.3280792%2016.2952837,14.7063884%2012.1438957,8.50730634%20C9.68053981,4.82888705%209.11176695,3.52427838%2014.0048556,5.01823814%20C15.9225035,5.60373513%2021.5065545,5.67661582%2023.8883871,7.62345848%20C25.0769351,8.594944%2025.7242255,11.5112508%2025.8302583,16.3723788%20Z'%20id='Path-8'%20fill='%2330AD68'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e";ye(Me,Se,Ve,xe,Te,He,We,Ce,be);const p=({currentView:w="Day",selectedDate:F=new Date,locale:I="en-US",firstDayOfWeek:R=0,showWeekNumber:_=!1,showWeekend:U=!0,rowAutoHeight:L=!0,workDays:Z=[1,2,3,4,5],height:G="550px",width:$="100%",showTimeIndicator:B=!0,startHour:z="06:00",endHour:Y="20:00",timeFormat:Q="HH:mm",timeScale:a={enable:!0,interval:60,slotCount:2},workHours:m={highlight:!0,start:"09:00",end:"17:00"},interval:s=1,numberOfWeeks:J=6,displayDate:K=null,showTrailingAndLeadingDates:X=!0,enableDateHeaderTemplate:d=!1,enableCellTemplate:c=!1,enablecellHeaderTemplate:ee=!1,allowOverlap:te=!0,spannedEventPlacement:ae="AllDayRow"})=>{const ne={dataSource:De,fields:{id:"id",subject:"subject",startTime:"startTime",endTime:"endTime",isAllDay:"isAllDay",location:"location",description:"description",isBlock:"isBlock",isReadonly:"isReadonly"},spannedEventPlacement:ae},re=e=>{console.log("Date changed :"+e)},oe=e=>{console.log("View changed :",e)},le=e=>{console.log("Cell clicked:",e)},ie=e=>{console.log("Cell double-clicked:",e),console.log("Cell double-clicked - could create a new event here")},se=e=>{console.log("Event clicked:",e)},de=e=>{console.log("Event double-clicked:",e)},h=e=>{var n,f;return t.jsxs("div",{className:"custom-date-header",children:[t.jsx("div",{className:"day-name",children:(n=e.date)==null?void 0:n.toLocaleDateString(void 0,{weekday:"long"})}),t.jsx("div",{className:"date-number",children:(f=e.date)==null?void 0:f.getDate()})]})},ce=e=>t.jsx("div",{className:"custom-week-day",children:t.jsx("div",{className:"day-name",children:e.day.slice(0,3)})}),ue=e=>[1,6].indexOf(e.getDay())>=0?t.jsx("img",{src:je}):"",me=e=>e.getDate()===30||e.getDate()===5?t.jsxs(t.Fragment,{children:[t.jsx("img",{src:Ne,alt:"Thanksgiving day"}),t.jsx("div",{className:"caption",children:"Thanksgiving day"})]}):e.getDate()===9||e.getDate()===15?t.jsxs(t.Fragment,{children:[t.jsx("img",{src:g,alt:"Party time"}),t.jsx("div",{className:"caption",children:"Party time"})]}):e.getDate()===13||e.getDate()===23?t.jsxs(t.Fragment,{children:[t.jsx("img",{src:g,alt:"Party time"}),t.jsx("div",{className:"caption",children:"Party time"})]}):"",u=e=>e.type==="workCell"?t.jsx("div",{className:"templatewrap",children:ue(e.date)}):e.type==="monthCell"?t.jsx("div",{className:"templatewrap",children:me(e.date)}):t.jsx(t.Fragment,{}),he=e=>{const n=e.date.toLocaleString("default",{month:"short"});return t.jsx("div",{className:"templatewrap",children:n+" "+e.date.getDate()})};return t.jsx("div",{className:"control-section",children:t.jsx("div",{className:"schedule-control",children:t.jsx(pe,{locale:I,children:t.jsxs(we,{height:G,width:$,selectedDate:F,currentView:w,eventSettings:ne,allowOverlap:te,startHour:z,endHour:Y,timeScale:{enable:a.enable,interval:a.interval,slotCount:a.slotCount},workHours:{highlight:m.highlight,start:m.start,end:m.end},workDays:Z,showTimeIndicator:B,timeFormat:Q,firstDayOfWeek:R,showWeekNumber:_,showWeekend:U,rowAutoHeight:L,onSelectedDateChange:re,onCurrentViewChange:oe,onCellClick:le,onCellDoubleClick:ie,onEventClick:se,onEventDoubleClick:de,children:[t.jsx(fe,{interval:s,dateHeaderTemplate:d?h:void 0,cellTemplate:c?u:void 0,timeScale:{enable:a.enable,interval:a.interval,slotCount:a.slotCount}}),t.jsx(ge,{interval:s,dateHeaderTemplate:d?h:void 0,cellTemplate:c?u:void 0,timeScale:{enable:a.enable,interval:a.interval,slotCount:a.slotCount}}),t.jsx(ve,{interval:s,dateHeaderTemplate:d?h:void 0,cellTemplate:c?u:void 0,timeScale:{enable:a.enable,interval:a.interval,slotCount:a.slotCount}}),t.jsx(ke,{interval:s,weekDayTemplate:d?ce:void 0,cellTemplate:c?u:void 0,cellHeaderTemplate:ee?he:void 0,numberOfWeeks:J,displayDate:K,showTrailingAndLeadingDates:X})]})})})})};try{p.displayName="ScheduleSample",p.__docgenInfo={description:"",displayName:"ScheduleSample",props:{currentView:{defaultValue:{value:"Day"},description:"Initial view to display.",name:"currentView",required:!1,type:{name:"string"}},selectedDate:{defaultValue:{value:"new Date()"},description:"",name:"selectedDate",required:!1,type:{name:"Date"}},firstDayOfWeek:{defaultValue:{value:"0"},description:"First day of the week (0 for Sunday, 1 for Monday, etc.).",name:"firstDayOfWeek",required:!1,type:{name:"number"}},showWeekNumber:{defaultValue:{value:"false"},description:"Whether to show week numbers.",name:"showWeekNumber",required:!1,type:{name:"boolean"}},showWeekend:{defaultValue:{value:"true"},description:"Whether to show weekends.",name:"showWeekend",required:!1,type:{name:"boolean"}},workDays:{defaultValue:{value:"[1, 2, 3, 4, 5]"},description:"Work days to display in the work week view (0 for Sunday, 1 for Monday, etc.).",name:"workDays",required:!1,type:{name:"number[]"}},height:{defaultValue:{value:"550px"},description:"The height of the schedule component.",name:"height",required:!1,type:{name:"string"}},width:{defaultValue:{value:"100%"},description:"The width of the schedule component.",name:"width",required:!1,type:{name:"string"}},showTimeIndicator:{defaultValue:{value:"true"},description:"Whether to show the current time indicator.",name:"showTimeIndicator",required:!1,type:{name:"boolean"}},startHour:{defaultValue:{value:"06:00"},description:"The start hour of the schedule.",name:"startHour",required:!1,type:{name:"string"}},endHour:{defaultValue:{value:"20:00"},description:"The end hour of the schedule.",name:"endHour",required:!1,type:{name:"string"}},timeFormat:{defaultValue:{value:"HH:mm"},description:"The time format for the schedule (12h or 24h).",name:"timeFormat",required:!1,type:{name:"string"}},timeScale:{defaultValue:{value:"{ enable: true, interval: 60, slotCount: 2 }"},description:"Custom time scale configuration.",name:"timeScale",required:!1,type:{name:"{ enable?: boolean; interval?: number; slotCount?: number; }"}},workHours:{defaultValue:{value:"{ highlight: true, start: '09:00', end: '17:00' }"},description:"Work hours configuration.",name:"workHours",required:!1,type:{name:"{ highlight?: boolean; start?: string; end?: string; }"}},interval:{defaultValue:{value:"1"},description:"Interval for day, week and work week views.",name:"interval",required:!1,type:{name:"number"}},enableDateHeaderTemplate:{defaultValue:{value:"false"},description:"Whether to use a custom date header template.",name:"enableDateHeaderTemplate",required:!1,type:{name:"boolean"}},enableCellTemplate:{defaultValue:{value:"false"},description:"Whether to use a custom cell template.",name:"enableCellTemplate",required:!1,type:{name:"boolean"}},enablecellHeaderTemplate:{defaultValue:{value:"false"},description:`Month view with custom cell header template.
Using a custom template for month cell headers`,name:"enablecellHeaderTemplate",required:!1,type:{name:"boolean"}},spannedEventPlacement:{defaultValue:{value:"AllDayRow"},description:"Defines how to render events that span more than 24 hours.",name:"spannedEventPlacement",required:!1,type:{name:"enum",value:[{value:'"AllDayRow"'},{value:'"TimeSlot"'}]}},allowOverlap:{defaultValue:{value:"true"},description:"Determines whether events can overlap.",name:"allowOverlap",required:!1,type:{name:"boolean"}},numberOfWeeks:{defaultValue:{value:"6"},description:`Month view with custom number of weeks.
Customizing the number of weeks displayed in month view`,name:"numberOfWeeks",required:!1,type:{name:"number"}},displayDate:{defaultValue:{value:"null"},description:"Setting a specific starting week date for the month view",name:"displayDate",required:!1,type:{name:"Date"}},showTrailingAndLeadingDates:{defaultValue:{value:"true"},description:`Month view with hidden trailing and leading dates.
Hiding the dates from previous and next months`,name:"showTrailingAndLeadingDates",required:!1,type:{name:"boolean"}},rowAutoHeight:{defaultValue:{value:"true"},description:"",name:"rowAutoHeight",required:!1,type:{name:"boolean"}},locale:{defaultValue:{value:"en-US"},description:"Setting locale values",name:"locale",required:!1,type:{name:"string"}}}}}catch{}const Re={title:"Schedule/Views",component:p,parameters:{layout:"padded"},tags:["autodocs"],argTypes:{currentView:{control:"select",options:["Day","Week","WorkWeek","Month"],description:"Initial view to display"},locale:{control:"select",options:["en-US","fr-CH","ar"]},firstDayOfWeek:{control:"select",options:[0,1,2,3,4,5,6],description:"First day of the week (0 for Sunday, 1 for Monday, etc.)"},showWeekNumber:{control:"boolean",description:"Whether to show week numbers"},showWeekend:{control:"boolean",description:"Whether to show weekends"},workDays:{control:"object",description:"Work days to display in the work week view (0 for Sunday, 1 for Monday, etc.) as array of numbers [1,2,3,4,5]",table:{type:{summary:"number[]"}}},height:{control:"text",description:"Height of the schedule component"},width:{control:"text",description:"Width of the schedule component"},showTimeIndicator:{control:"boolean",description:"Whether to show the current time indicator"},startHour:{control:"text",description:"Start hour of the schedule (format: HH:mm)"},endHour:{control:"text",description:"End hour of the schedule (format: HH:mm)"},timeFormat:{control:"select",options:["h:mm a","HH:mm"],description:"Time format (12-hour or 24-hour)"},timeScale:{control:"object",description:"Time scale configuration for the schedule"},workHours:{control:"object",description:"Work hours configuration"},interval:{control:"number",description:"Interval for the view (number of days/weeks to display)"},spannedEventPlacement:{control:"select",options:["AllDayRow","TimeSlot"],description:"How to render spanned events"},allowOverlap:{control:"boolean",description:"Whether to allow events to overlap"}}},r={args:{currentView:"Day",selectedDate:new Date(2025,6,14),height:"550px",width:"100%",showTimeIndicator:!0,allowOverlap:!0,startHour:"07:00",endHour:"19:00",timeFormat:"HH:mm",timeScale:{enable:!0,interval:60,slotCount:2},workHours:{highlight:!0,start:"09:00",end:"17:00"},interval:1,enableDateHeaderTemplate:!1,enableCellTemplate:!1,showWeekNumber:!1,showWeekend:!0,firstDayOfWeek:0,spannedEventPlacement:"AllDayRow"}},o={args:{currentView:"Week",selectedDate:new Date(2025,6,14),height:"550px",width:"100%",showTimeIndicator:!0,allowOverlap:!0,startHour:"07:00",endHour:"19:00",timeFormat:"HH:mm",timeScale:{enable:!0,interval:60,slotCount:2},workHours:{highlight:!0,start:"09:00",end:"17:00"},interval:1,enableDateHeaderTemplate:!1,enableCellTemplate:!1,showWeekNumber:!0,showWeekend:!0,firstDayOfWeek:1,workDays:[1,2,3],spannedEventPlacement:"TimeSlot"}},l={args:{currentView:"WorkWeek",selectedDate:new Date(2025,6,14),height:"550px",width:"100%",showTimeIndicator:!0,allowOverlap:!0,startHour:"08:00",endHour:"18:00",timeFormat:"HH:mm",timeScale:{enable:!0,interval:30,slotCount:1},workHours:{highlight:!0,start:"10:00",end:"16:00"},interval:1,enableDateHeaderTemplate:!1,enableCellTemplate:!1,showWeekNumber:!1,showWeekend:!1,firstDayOfWeek:1,workDays:[1,2,3,4,5],spannedEventPlacement:"AllDayRow"}},i={args:{currentView:"Month",selectedDate:new Date(2025,6,14),height:"550px",width:"100%",allowOverlap:!0,showWeekNumber:!0,showWeekend:!0,firstDayOfWeek:0,workDays:[1,2,3,4,5],interval:1,numberOfWeeks:null,displayDate:null,timeFormat:"h:mm a",enableDateHeaderTemplate:!1,enablecellHeaderTemplate:!1,enableCellTemplate:!1,rowAutoHeight:!1,showTrailingAndLeadingDates:!0,locale:"en-US"}};var v,k,y,D,b;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    currentView: 'Day',
    selectedDate: new Date(2025, 6, 14),
    height: '550px',
    width: '100%',
    showTimeIndicator: true,
    allowOverlap: true,
    startHour: '07:00',
    endHour: '19:00',
    timeFormat: 'HH:mm',
    timeScale: {
      enable: true,
      interval: 60,
      slotCount: 2
    },
    workHours: {
      highlight: true,
      start: '09:00',
      end: '17:00'
    },
    interval: 1,
    enableDateHeaderTemplate: false,
    enableCellTemplate: false,
    showWeekNumber: false,
    showWeekend: true,
    firstDayOfWeek: 0,
    spannedEventPlacement: 'AllDayRow'
  }
}`,...(y=(k=r.parameters)==null?void 0:k.docs)==null?void 0:y.source},description:{story:`Day view of the Schedule component.\r

This example demonstrates:\r
- Day-specific rendering with proper date format\r
- View-specific time scale configuration (60 minute intervals with 2 slots)\r
- All-day events rendering\r
- Current time indicator\r
- Work hours highlighting (9 AM to 5 PM)\r
- Custom start and end hours (7 AM to 7 PM)\r
- Event settings (all properties including recurrence)`,...(b=(D=r.parameters)==null?void 0:D.docs)==null?void 0:b.description}}};var C,W,H,T,x;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    currentView: 'Week',
    selectedDate: new Date(2025, 6, 14),
    height: '550px',
    width: '100%',
    showTimeIndicator: true,
    allowOverlap: true,
    startHour: '07:00',
    endHour: '19:00',
    timeFormat: 'HH:mm',
    timeScale: {
      enable: true,
      interval: 60,
      slotCount: 2
    },
    workHours: {
      highlight: true,
      start: '09:00',
      end: '17:00'
    },
    interval: 1,
    enableDateHeaderTemplate: false,
    enableCellTemplate: false,
    showWeekNumber: true,
    showWeekend: true,
    firstDayOfWeek: 1,
    workDays: [1, 2, 3],
    spannedEventPlacement: 'TimeSlot'
  }
}`,...(H=(W=o.parameters)==null?void 0:W.docs)==null?void 0:H.source},description:{story:`Week view of the Schedule component.\r

This example demonstrates:\r
- Week-specific rendering with proper date format\r
- First day of week configuration (Monday)\r
- Show weekends\r
- Week number display\r
- All-day and multi-day events rendering\r
- Current time indicator\r
- Custom time scale formatting (60 minute intervals)\r
- Work hours highlighting (9 AM to 5 PM)`,...(x=(T=o.parameters)==null?void 0:T.docs)==null?void 0:x.description}}};var V,S,M,j,N;l.parameters={...l.parameters,docs:{...(V=l.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    currentView: 'WorkWeek',
    selectedDate: new Date(2025, 6, 14),
    height: '550px',
    width: '100%',
    showTimeIndicator: true,
    allowOverlap: true,
    startHour: '08:00',
    endHour: '18:00',
    timeFormat: 'HH:mm',
    timeScale: {
      enable: true,
      interval: 30,
      slotCount: 1
    },
    workHours: {
      highlight: true,
      start: '10:00',
      end: '16:00'
    },
    interval: 1,
    enableDateHeaderTemplate: false,
    enableCellTemplate: false,
    showWeekNumber: false,
    showWeekend: false,
    firstDayOfWeek: 1,
    workDays: [1, 2, 3, 4, 5],
    spannedEventPlacement: 'AllDayRow'
  }
}`,...(M=(S=l.parameters)==null?void 0:S.docs)==null?void 0:M.source},description:{story:`Work Week view of the Schedule component.\r

This example demonstrates:\r
- Work week-specific rendering with proper date format\r
- Work days configuration (Monday to Friday)\r
- All-day events rendering\r
- Current time indicator\r
- Custom templates for events, cells and time slots\r
- Custom work hours (10 AM to 4 PM)\r
- Finer time scale (30 minute intervals)\r
- More compact display (8 AM to 6 PM time range)\r
- Showcasing readonly and block events`,...(N=(j=l.parameters)==null?void 0:j.docs)==null?void 0:N.description}}};var O,A,q,E,P;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    currentView: 'Month',
    selectedDate: new Date(2025, 6, 14),
    height: '550px',
    width: '100%',
    allowOverlap: true,
    showWeekNumber: true,
    showWeekend: true,
    firstDayOfWeek: 0,
    workDays: [1, 2, 3, 4, 5],
    interval: 1,
    numberOfWeeks: null,
    displayDate: null,
    timeFormat: 'h:mm a',
    enableDateHeaderTemplate: false,
    enablecellHeaderTemplate: false,
    enableCellTemplate: false,
    rowAutoHeight: false,
    showTrailingAndLeadingDates: true,
    locale: 'en-US'
  }
}`,...(q=(A=i.parameters)==null?void 0:A.docs)==null?void 0:q.source},description:{story:`Month View of the Schedule component.\r
\r
This example demonstrates:\r
- Month-specific rendering showing all days in the current month\r
- Current date highlighting\r
- Date navigation (clicking a date navigates to Day view)\r
- Week numbers display (optional)\r
- Custom first day of week (Monday)\r
- Multi-month display capability using the interval property\r
- Work days highlighting`,...(P=(E=i.parameters)==null?void 0:E.docs)==null?void 0:P.description}}};const _e=["DayView","WeekView","WorkWeekView","MonthView"];export{r as DayView,i as MonthView,o as WeekView,l as WorkWeekView,_e as __namedExportsOrder,Re as default};
