package com.chessgame.chess_backend.service;

import org.springframework.stereotype.Service;
import java.io.*;
import java.nio.charset.StandardCharsets;

@Service
public class StockfishService {
    private Process stockfish;
    private BufferedWriter writer;
    private BufferedReader reader;
    private String stockfishPath = "stockfish/stockfish-windows-x86-64-avx2.exe";

    // Constructor which initiates Stockfish
    public StockfishService() throws IOException {
        // Load the Stockfish executable from the classpath
        String path = getClass()
                        .getClassLoader()
                        .getResource("stockfish/stockfish-windows-x86-64-avx2.exe")
                        .getPath();

        // Decode the URL-encoded path (handles spaces and special characters)
        path = java.net.URLDecoder.decode(path, StandardCharsets.UTF_8);

        // Initialize the Stockfish process
        stockfish = new ProcessBuilder(path).start();
        writer = new BufferedWriter(new OutputStreamWriter(stockfish.getOutputStream()));
        reader = new BufferedReader(new InputStreamReader(stockfish.getInputStream()));

        // Send the "uci" command to initialize Stockfish
        sendCommand("uci");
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
