pipeline{
    agent any

    stages{
        stage("hello world") {
            steps{
                echo "hello world"
            }
        }

        stage("take approval") {
            steps{
                timeout(time: 5, unit : 'MINUTES') {
                    input message : "Do u want to proceed?" , ok : "Proceed"
                }
            }
        }

        stage ("sending email") {
            steps {
                catchError(buildResult: 'SUCCESS', stageResult: 'UNSTABLE') {
                    mail bcc: '', body: 'Testing is completed', cc: '', from: 'skpsystaldyn@gmail.com', replyTo: '', subject: 'Testing', to: 'iamskp2001@gmail.com'
                }
            }
        }

        stage("finish task") {
            steps{
                echo "task is finished"
            }
        }
    }
}