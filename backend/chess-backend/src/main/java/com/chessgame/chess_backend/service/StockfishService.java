package com.chessgame.chess_backend.service;

import org.springframework.stereotype.Service;
import java.io.*;

@Service
public class StockfishService {

    private String stockfishPath;
    private Process stockfish;
    private BufferedWriter writer;
    private BufferedReader reader;

    // Constructor which initiates Stockfish
    public StockfishService() throws IOException {
        try {
            // Use ClassLoader to access the "resources" directory
            String resourcePath = getClass().getClassLoader().getResource(
                    "stockfish/stockfish-windows-x86-64-avx2.exe").getPath();
            File stockfishFile = new File(resourcePath);

            if (!stockfishFile.exists()) {
                throw new IOException("Stockfish executable not found at: " + resourcePath);
            }

            stockfishPath = stockfishFile.getAbsolutePath();
            System.out.println("Stockfish Path: " + stockfishPath);
            runStockfish();

            writer = new BufferedWriter(new OutputStreamWriter(stockfish.getOutputStream()));
            reader = new BufferedReader(new InputStreamReader(stockfish.getInputStream()));
            sendCommand("uci");

        } catch (Exception e) {
            throw new RuntimeException("Failed to load Stockfish executable.", e);
        }
    }

    public void runStockfish() {
        try {
            stockfish = new ProcessBuilder(stockfishPath).start();
            System.out.println("Stockfish process started.");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    // Helper method to send a command to Stockfish
    private void sendCommand(String command) throws IOException {
        writer.write(command + "\n");
        writer.flush();
    }

    // Send a FEN string and a move to Stockfish for validation
    public boolean isValidMove(String fen, String move) throws IOException {
        writer.write("position fen " + fen + "\n");
        writer.write("go move " + move + "\n");
        writer.flush();

        // Read the response from Stockfish
        String line;
        while ((line = reader.readLine()) != null) {
            if (line.startsWith("bestmove")) {
                String bestMove = line.split(" ")[1];
                return bestMove.equals(move);
            }
        }
        return false;
    }

    // Close Stockfish application
    public void close() throws IOException {
        sendCommand("quit"); // Tell Stockfish to terminate
        stockfish.destroy(); // Forcefully close if needed
        writer.close();
        reader.close();
    }
}
