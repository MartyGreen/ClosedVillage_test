{\rtf1\ansi\ansicpg1251\cocoartf2868
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fnil\fcharset0 Menlo-Regular;\f1\fnil\fcharset0 Menlo-Bold;}
{\colortbl;\red255\green255\blue255;\red172\green75\blue78;\red0\green0\blue0;\red89\green113\blue135;
\red226\green0\blue10;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c73725\c37647\c37647;\cssrgb\c0\c0\c0\c70196;\cssrgb\c41961\c51765\c60000\c14902;
\cssrgb\c91765\c3137\c1961;\cssrgb\c0\c0\c0\c50196;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs24\fsmilli12250 \cf2 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 document\cf3 \cb4 \strokec3 .
\f1\b \cf5 \cb1 \strokec5 addEventListener
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 'DOMContentLoaded'\cf3 \cb4 \strokec3 , 
\f1\b \cb1 function
\f0\b0 \cb4 () \{ \cf6 \cb1 \strokec6 // \uc0\u1054 \u1073 \u1088 \u1072 \u1073 \u1086 \u1090 \u1095 \u1080 \u1082  \u1076 \u1083 \u1103  \u1082 \u1085 \u1086 \u1087 \u1086 \u1082  \'ab\u1042  \u1082 \u1086 \u1088 \u1079 \u1080 \u1085 \u1091 \'bb \u1074  \u1082 \u1072 \u1088 \u1090 \u1086 \u1095 \u1082 \u1072 \u1093  \u1090 \u1086 \u1074 \u1072 \u1088 \u1086 \u1074 \cf3 \cb4 \strokec3  
\f1\b \cb1 const
\f0\b0 \cb4  orderButtons = \cf2 \cb1 \strokec2 document\cf3 \cb4 \strokec3 .
\f1\b \cf5 \cb1 \strokec5 querySelectorAll
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 '.order-btn'\cf3 \cb4 \strokec3 ); orderButtons.
\f1\b \cf5 \cb1 \strokec5 forEach
\f0\b0 \cf3 \cb4 \strokec3 (\cb1 button =>\cb4  \{ button.
\f1\b \cf5 \cb1 \strokec5 addEventListener
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 'click'\cf3 \cb4 \strokec3 , 
\f1\b \cb1 function
\f0\b0 \cb4 () \{ 
\f1\b \cb1 const
\f0\b0 \cb4  form = \cf2 \cb1 \strokec2 this\cf3 \cb4 \strokec3 .
\f1\b \cf5 \cb1 \strokec5 closest
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 '.order-form'\cf3 \cb4 \strokec3 ); 
\f1\b \cb1 const
\f0\b0 \cb4  quantity = form.
\f1\b \cf5 \cb1 \strokec5 querySelector
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 '.quantity'\cf3 \cb4 \strokec3 ).\cb1 value\cb4 ; 
\f1\b \cb1 const
\f0\b0 \cb4  productName = form.
\f1\b \cf5 \cb1 \strokec5 closest
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 '.product'\cf3 \cb4 \strokec3 ).
\f1\b \cf5 \cb1 \strokec5 querySelector
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 'h3'\cf3 \cb4 \strokec3 ).\cb1 textContent\cb4 ; 
\f1\b \cb1 const
\f0\b0 \cb4  price = form.
\f1\b \cf5 \cb1 \strokec5 closest
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 '.product'\cf3 \cb4 \strokec3 ).
\f1\b \cf5 \cb1 \strokec5 querySelector
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 '.price'\cf3 \cb4 \strokec3 ).\cb1 textContent\cb4 ; 
\f1\b \cf5 \cb1 \strokec5 alert
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 `\uc0\u1058 \u1086 \u1074 \u1072 \u1088  "\cf3 \strokec3 $\{productName\}\cf5 \strokec5 " \uc0\u1076 \u1086 \u1073 \u1072 \u1074 \u1083 \u1077 \u1085  \u1074  \u1082 \u1086 \u1088 \u1079 \u1080 \u1085 \u1091 ! \u1050 \u1086 \u1083 \u1080 \u1095 \u1077 \u1089 \u1090 \u1074 \u1086 : \cf3 \strokec3 $\{quantity\}\cf5 \strokec5 `\cf3 \cb4 \strokec3 ); \cf6 \cb1 \strokec6 // \uc0\u1047 \u1076 \u1077 \u1089 \u1100  \u1084 \u1086 \u1078 \u1085 \u1086  \u1076 \u1086 \u1073 \u1072 \u1074 \u1080 \u1090 \u1100  \u1083 \u1086 \u1075 \u1080 \u1082 \u1091  \u1076 \u1086 \u1073 \u1072 \u1074 \u1083 \u1077 \u1085 \u1080 \u1103  \u1074  \u1082 \u1086 \u1088 \u1079 \u1080 \u1085 \u1091  \u1080 \u1083 \u1080  \u1086 \u1090 \u1087 \u1088 \u1072 \u1074 \u1082 \u1080  \u1079 \u1072 \u1103 \u1074 \u1082 \u1080 \cf3 \cb4 \strokec3  \}); \}); \cf6 \cb1 \strokec6 // \uc0\u1054 \u1073 \u1088 \u1072 \u1073 \u1086 \u1090 \u1095 \u1080 \u1082  \u1086 \u1089 \u1085 \u1086 \u1074 \u1085 \u1086 \u1081  \u1092 \u1086 \u1088 \u1084 \u1099  \u1079 \u1072 \u1082 \u1072 \u1079 \u1072 \cf3 \cb4 \strokec3  
\f1\b \cb1 const
\f0\b0 \cb4  mainForm = \cf2 \cb1 \strokec2 document\cf3 \cb4 \strokec3 .
\f1\b \cf5 \cb1 \strokec5 getElementById
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 'main-order-form'\cf3 \cb4 \strokec3 ); mainForm.
\f1\b \cf5 \cb1 \strokec5 addEventListener
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 'submit'\cf3 \cb4 \strokec3 , 
\f1\b \cb1 function
\f0\b0 \cb4 (\cb1 e\cb4 ) \{ e.
\f1\b \cf5 \cb1 \strokec5 preventDefault
\f0\b0 \cf3 \cb4 \strokec3 (); 
\f1\b \cf5 \cb1 \strokec5 alert
\f0\b0 \cf3 \cb4 \strokec3 (\cf5 \cb1 \strokec5 '\uc0\u1042 \u1072 \u1096 \u1072  \u1079 \u1072 \u1103 \u1074 \u1082 \u1072  \u1086 \u1090 \u1087 \u1088 \u1072 \u1074 \u1083 \u1077 \u1085 \u1072 ! \u1052 \u1099  \u1089 \u1074 \u1103 \u1078 \u1077 \u1084 \u1089 \u1103  \u1089  \u1074 \u1072 \u1084 \u1080  \u1074  \u1073 \u1083 \u1080 \u1078 \u1072 \u1081 \u1096 \u1077 \u1077  \u1074 \u1088 \u1077 \u1084 \u1103 .'\cf3 \cb4 \strokec3 ); mainForm.
\f1\b \cf5 \cb1 \strokec5 reset
\f0\b0 \cf3 \cb4 \strokec3 (); \cf6 \cb1 \strokec6 // \uc0\u1047 \u1076 \u1077 \u1089 \u1100  \u1084 \u1086 \u1078 \u1085 \u1086  \u1076 \u1086 \u1073 \u1072 \u1074 \u1080 \u1090 \u1100  \u1086 \u1090 \u1087 \u1088 \u1072 \u1074 \u1082 \u1091  \u1076 \u1072 \u1085 \u1085 \u1099 \u1093  \u1085 \u1072  \u1089 \u1077 \u1088 \u1074 \u1077 \u1088 \cf3 \cb4 \strokec3  \}); \});}