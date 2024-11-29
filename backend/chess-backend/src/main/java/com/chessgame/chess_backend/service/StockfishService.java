package com.chessgame.chess_backend.service;

import com.chessgame.chess_backend.model.GameState;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.io.*;
import java.nio.charset.StandardCharsets;



@Service
public class StockfishService {

    private GameState gameState;

    private Process stockfish;
    private BufferedWriter writer;
    private BufferedReader reader;
    private String stockfishPath = "stockfish/stockfish-windows-x86-64-avx2.exe";


    // Constructor which initiates Stockfish
    public StockfishService(GameState gameState) throws IOException {

        this.gameState = gameState;
        openStockfish();
    }

    public void openStockfish() throws IOException {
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


        sendCommand("uci");
        getOutput();
    }

    // Helper method to send a command to Stockfish
    private void sendCommand(String command) throws IOException {
        writer.write(command + "\n");
        writer.flush();
    }

    public void getOutput() throws IOException {

        StringBuilder output = new StringBuilder();
        String line;
        while ((line = reader.readLine()) != null) {
            if (line.startsWith("uciok") || line.startsWith("readyok")) {
                break; // Stockfish should be ready now, you can stop reading
            }
        }
    }

    public boolean isValidMove(String fen, String move) throws IOException {
        sendCommand("position fen " + fen);
        sendCommand("go perft 3");
        return readMoveLegality(move);
    }

    public boolean checkmateCheck() throws IOException {
        sendCommand("position fen " + gameState.getFen());
        sendCommand("go movetime 100");

        String line;

        while ((line = reader.readLine()) != null) {
            //System.out.println(line);
            if (line.contains("bestmove (none)")) {
                System.out.println("Checkmate!");
                gameState.setCheckmate(true);
                return true;
            }
            if (line.contains("bestmove")) {
                return false;
            }

        }
        return false;
    }

    public String enemyMove(String fen) throws IOException {
        sendCommand("position fen " + fen);
        sendCommand("go movetime 1000");

        String line;
        while ((line = reader.readLine()) != null) {
            //System.out.println(line);
            if (line.startsWith("bestmove")) {
                String[] parts = line.split(" ");
                return parts[1]; // Return the best move
            }
        }
        return null;
    }

    // Send a FEN string and a move to Stockfish for validation
    public boolean readMoveLegality(String move) throws IOException {
        String line;
        while ((line = reader.readLine()) != null) {
            //System.out.println(line);
            if (line.contains(move)) {
                return true;
            }
            if (line.contains("Nodes searched: 0")) {
                gameState.setCheckmate(true);
                System.out.println("Checkmate!");
            }
            if (line.contains("Nodes searched:")) {
                return false;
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
