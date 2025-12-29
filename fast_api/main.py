from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import yfinance as yf
import numpy as np
import pandas as pd
import json

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/tickers")
async def get_tickers():
    return {"tickers": ["PETR4.SA", "VALE3.SA", "ITUB4.SA", "BBDC4.SA", "WEGE3.SA"]}

@app.get("/api/line/{ticker}")
async def get_line(ticker: str = "PETR4.SA"):
    df = yf.download(ticker, period="1y", progress=False)
    df['Return'] = ((df['Close'] / df['Close'].iloc[0]) - 1) * 100
    
    fig = go.Figure()
    fig.add_trace(go.Scatter(
        x=df.index, y=df['Return'],
        mode='lines',
        name='Rentabilidade %',
        line=dict(color='#0066CC', width=3),
        hovertemplate='<b>%{x|%d/%m}</b><br>Retorno: %{y:.2f}%<extra></extra>'
    ))
    
    fig.update_layout(
        title=f'Gráfico de Linhas: {ticker}',
        xaxis_title='Data',
        yaxis_title='Retorno (%)',
        hovermode='x unified',
        template='plotly_dark',
        height=400,
        plot_bgcolor='#0F1419',
        paper_bgcolor='#0F1419',
        font=dict(color='#FFFFFF'),
        margin=dict(l=50, r=50, t=50, b=50)
    )
    
    return {"data": fig.to_json()}

@app.get("/api/bars/{ticker}")
async def get_bars(ticker: str = "PETR4.SA"):
    df = yf.download(ticker, period="1y", progress=False)
    df['Month'] = df.index.strftime('%B')
    monthly_return = df.groupby('Month')['Close'].apply(lambda x: ((x.iloc[-1] / x.iloc[0]) - 1) * 100).reset_index()
    monthly_return.columns = ['Month', 'Return']
    
    fig = go.Figure()
    colors = ['#00CC00' if x > 0 else '#FF0000' for x in monthly_return['Return']]
    
    fig.add_trace(go.Bar(
        x=monthly_return['Month'],
        y=monthly_return['Return'],
        marker=dict(color=colors),
        hovertemplate='<b>%{x}</b><br>Retorno: %{y:.2f}%<extra></extra>'
    ))
    
    fig.update_layout(
        title=f'Gráfico de Barras: {ticker}',
        xaxis_title='Mês',
        yaxis_title='Retorno (%)',
        template='plotly_dark',
        height=400,
        plot_bgcolor='#0F1419',
        paper_bgcolor='#0F1419',
        font=dict(color='#FFFFFF'),
        margin=dict(l=50, r=50, t=50, b=50)
    )
    
    return {"data": fig.to_json()}

@app.get("/api/scatter/{ticker}")
async def get_scatter(ticker: str = "PETR4.SA"):
    df = yf.download(ticker, period="1y", progress=False)
    df['Volume_M'] = df['Volume'] / 1000000
    df['Return'] = ((df['Close'] / df['Close'].iloc[0]) - 1) * 100
    
    fig = go.Figure()
    fig.add_trace(go.Scatter(
        x=df['Volume_M'],
        y=df['Return'],
        mode='markers',
        marker=dict(
            size=8,
            color=df['Return'],
            colorscale='RdBu',
            showscale=True,
            colorbar=dict(title='Retorno %')
        ),
        hovertemplate='<b>Volume: %{x:.1f}M</b><br>Retorno: %{y:.2f}%<extra></extra>'
    ))
    
    fig.update_layout(
        title=f'Scatter: Volume vs Retorno - {ticker}',
        xaxis_title='Volume (Milhões)',
        yaxis_title='Retorno (%)',
        template='plotly_dark',
        height=400,
        plot_bgcolor='#0F1419',
        paper_bgcolor='#0F1419',
        font=dict(color='#FFFFFF'),
        margin=dict(l=50, r=50, t=50, b=50)
    )
    
    return {"data": fig.to_json()}

@app.get("/api/boxplot/{ticker}")
async def get_boxplot(ticker: str = "PETR4.SA"):
    df = yf.download(ticker, period="3y", progress=False)
    df['Year'] = df.index.year
    df['Month'] = df.index.month
    df['Return'] = ((df['Close'] / df['Close'].iloc[0]) - 1) * 100
    
    years = df['Year'].unique()
    
    fig = make_subplots(
        rows=1, cols=len(years),
        subplot_titles=[f'{int(year)}' for year in years]
    )
    
    for idx, year in enumerate(sorted(years), 1):
        year_data = df[df['Year'] == year]
        monthly_returns = [year_data[year_data['Month'] == m]['Return'].values for m in range(1, 13)]
        
        fig.add_trace(
            go.Box(
                y=monthly_returns[0] if len(monthly_returns[0]) > 0 else [0],
                name=f'{int(year)}',
                marker=dict(color='#0066CC'),
                hovertemplate='<b>%{y:.2f}%</b><extra></extra>'
            ),
            row=1, col=idx
        )
    
    fig.update_yaxes(title_text='Retorno (%)', row=1, col=1)
    fig.update_layout(
        title=f'BoxPlot: Distribuição Mensal - {ticker}',
        template='plotly_dark',
        height=400,
        plot_bgcolor='#0F1419',
        paper_bgcolor='#0F1419',
        font=dict(color='#FFFFFF'),
        showlegend=False,
        margin=dict(l=50, r=50, t=50, b=50)
    )
    
    return {"data": fig.to_json()}

@app.get("/api/table")
async def get_table():
    tickers = ["PETR4.SA", "VALE3.SA", "ITUB4.SA", "BBDC4.SA", "WEGE3.SA"]
    data = []
    
    for ticker in tickers:
        df = yf.download(ticker, period="1y", progress=False)
        price = df['Close'].iloc[-1]
        initial = df['Close'].iloc[0]
        ret = ((price / initial) - 1) * 100
        volatility = df['Close'].pct_change().std() * np.sqrt(252) * 100
        volume = df['Volume'].mean() / 1000000
        
        data.append({
            "ticker": ticker,
            "precoAtual": f"R$ {price:.2f}",
            "retorno": f"{ret:.2f}%",
            "percentilRetorno": int(50 + ret),
            "volatilidade": f"{volatility:.2f}%",
            "volumeM": f"{volume:.1f}M"
        })
    
    return {"data": data}
