import{j as e}from"./index-D7BLJ8bQ.js";import{r as p}from"./index-BCtMShv3.js";import{P as u,S as x,D as g,W as j,a as S,M as f,l as T}from"./month-view-osIopmZM.js";import{d as h}from"./dataSource-Dt72Rz-b.js";import{c as y,w as D,n as R,a as w,b as k,d as b,f as L,e as I,g as N}from"./timeZoneNames-Bc31nqkr.js";/* empty css               */import"./index-D-fs5e6L.js";T(N,I,L,b,k,w,R,D,y);const v=({locale:r="en-US"})=>{const o=p.useRef(null),n={dataSource:h,fields:{id:"Id",subject:"Subject",location:"Location",description:"Description",startTime:"StartTime",endTime:"EndTime",isAllDay:"IsAllDay",isBlock:"IsBlock",isReadonly:"IsReadonly"}};return e.jsx("div",{className:"control-section",children:e.jsx("div",{className:"schedule-control",children:e.jsx(u,{locale:r,children:e.jsxs(x,{ref:o,height:"550px",width:"100%",selectedDate:new Date(2017,10,1),currentView:"Week",eventSettings:n,children:[e.jsx(g,{}),e.jsx(j,{}),e.jsx(S,{}),e.jsx(f,{})]})})})})},C=({direction:r="rtl"})=>{const o={dataSource:h,fields:{id:"Id",subject:"Subject",location:"Location",description:"Description",startTime:"StartTime",endTime:"EndTime",isAllDay:"IsAllDay",isBlock:"IsBlock",isReadonly:"IsReadonly"}},n=p.useRef(null);return e.jsx("div",{className:"control-section",children:e.jsx("div",{className:"schedule-control",children:e.jsx(u,{dir:r,children:e.jsxs(x,{ref:n,height:"550px",width:"100%",selectedDate:new Date(2017,10,1),currentView:"Week",eventSettings:o,children:[e.jsx(g,{}),e.jsx(j,{}),e.jsx(S,{}),e.jsx(f,{})]})})})})},B={title:"Schedule/Globalization",parameters:{layout:"padded",docs:{description:{component:"Meta configuration for the Storybook stories"}}},tags:["autodocs"]},s={render:r=>e.jsx(v,{...r}),args:{locale:"en-US"},parameters:{controls:{include:["locale"]}},argTypes:{locale:{control:"select",options:["en-US","fr-CH","ar"]}}},a={render:r=>e.jsx(C,{...r}),args:{direction:"rtl"},parameters:{controls:{include:["direction"]}},argTypes:{direction:{control:"select",options:["rtl","ltr"]}}};var t,c,i;s.parameters={...s.parameters,docs:{...(t=s.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: args => <LocaleSample {...args} />,
  args: {
    locale: 'en-US'
  },
  parameters: {
    controls: {
      include: ['locale']
    }
  },
  argTypes: {
    locale: {
      control: 'select',
      options: ['en-US', 'fr-CH', 'ar']
    }
  }
}`,...(i=(c=s.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var l,d,m;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: args => <RTLSample {...args} />,
  args: {
    direction: 'rtl'
  },
  parameters: {
    controls: {
      include: ['direction']
    }
  },
  argTypes: {
    direction: {
      control: 'select',
      options: ['rtl', 'ltr']
    }
  }
}`,...(m=(d=a.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};const z=["Localization","RTLMode"];export{s as Localization,a as RTLMode,z as __namedExportsOrder,B as default};
