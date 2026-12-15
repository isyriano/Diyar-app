package com.diyar.syriano

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val Gold = Color(0xFFC8A45D)
private val Paper = Color(0xFFFAF8F2)
private val Ink = Color(0xFF29251E)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { SyrianoApp() }
    }
}

@Composable
private fun SyrianoApp() {
    MaterialTheme(
        colorScheme = lightColorScheme(
            primary = Gold,
            background = Paper,
            surface = Color.White,
            onBackground = Ink,
            onSurface = Ink
        )
    ) {
        Scaffold(containerColor = Paper) { padding ->
            Column(
                modifier = Modifier.fillMaxSize().padding(padding).padding(22.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Spacer(Modifier.height(48.dp))
                Text("مكتبة دِيَار", fontSize = 30.sp, fontWeight = FontWeight.Bold, color = Ink)
                Text("SYRIANO", color = Gold, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(32.dp))
                Surface(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(24.dp),
                    color = Color.White,
                    shadowElevation = 2.dp
                ) {
                    Column(Modifier.padding(22.dp)) {
                        Text("أهلاً بك في مكتبة ديار", fontSize = 21.sp, fontWeight = FontWeight.Bold, color = Ink)
                        Spacer(Modifier.height(8.dp))
                        Text(
                            "مساحة تعليمية تجمع المعرفة والتقنية والإبداع.",
                            color = Color.DarkGray,
                            fontSize = 15.sp
                        )
                        Spacer(Modifier.height(20.dp))
                        Button(
                            onClick = {},
                            colors = ButtonDefaults.buttonColors(containerColor = Gold),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text("استكشاف الدروس", color = Color.White)
                        }
                    }
                }
                Spacer(Modifier.weight(1f))
                Text("الإصدار التأسيسي — قيد التطوير", color = Color.Gray, fontSize = 12.sp)
            }
        }
    }
}
